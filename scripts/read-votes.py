#!/usr/bin/env python3
"""議会だよりの「賛否一覧表」（PDF）を罫線のマスごとに読み、議会ごとの JSON を書く。

用意: python3 -m venv .venv && .venv/bin/pip install pdfplumber==0.11.11
使い方: .venv/bin/python scripts/read-votes.py <PDF> <号数> <書き出す先のフォルダ>
例:     .venv/bin/python scripts/read-votes.py dayori83.pdf 83 src/data/sessions

○●の数が、表の右端に印刷された賛成・反対の人数と合わなければ、何も書かずに止まる。
議員の名前も表の見出しから読む。議席は任期の途中で変わるので、番号で人を決めつけない。
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import pdfplumber

MARK = {"○": "yes", "●": "no", "欠": "absent", "△": "left", "除": "recused"}
NUMBER = re.compile(r"^(議提|委提|議|認|承|同|諮|請|陳|発)([0-9]+)([〜~][0-9]+)?$")
HEADING = re.compile(r"令和([0-9]+)年第([0-9]+)回(定例会|臨時会)審議結果\((.+?)\)")
SEATS = 19


def clean(cell: str | None) -> str:
    text = unicodedata.normalize("NFKC", cell or "").replace("〇", "○").replace("◯", "○")
    return re.sub(r"\s+", "", text)


def headings(page) -> list[tuple[float, dict]]:
    found = []
    for line in page.extract_text_lines():
        hit = HEADING.search(clean(line["text"]))
        if hit:
            year, number, kind, period = hit.groups()
            sid = f"r{year}-{number}" + ("" if kind == "定例会" else "-rinji")
            found.append((line["top"], {"id": sid, "name": f"令和{year}年第{number}回{kind}", "period": period}))
    return found


def read_row(cells: list[str], voters: int) -> dict | None:
    """1行を読む。見出しと、採決のない報告は None。それ以外の読めない行は、黙って飛ばさずに止まる"""
    joined = "".join(cells)
    if "議員名" in joined or "議決結果" in joined or "報告終了" in joined:
        return None
    if not NUMBER.match(cells[2]) or not cells[-2].isdigit() or cells[-3] != "長":
        sys.exit(f"読めない行があります: {cells}")
    key, yes, no = cells[2], int(cells[-2]), int(cells[-1])
    unanimous = "全会一致" in cells[5]
    marks = [] if unanimous else [MARK[c] for c in cells[5 : 5 + voters]]
    ok = (no == 0 and yes == voters) if unanimous else (marks.count("yes") == yes and marks.count("no") == no)
    if not ok:
        sys.exit(f"{key}: 印の数と、表の人数が合いません（賛成{yes}・反対{no}・印{len(marks)}）")
    return {"key": key, "official": cells[3], "result": cells[4], "yes": yes, "no": no, "unanimous": unanimous, "marks": marks}


def read_issue(pdf: str, issue: int) -> list[dict]:
    page = next((p for p in reversed(pdfplumber.open(pdf).pages) if headings(p)), None)
    if page is None:
        sys.exit("賛否一覧表が見つかりません")
    heads, members, sessions = headings(page), [], {}
    for table in sorted(page.find_tables(), key=lambda t: t.bbox[1]):
        rows = [[clean(c) for c in row] for row in table.extract()]
        if not any("長" in row for row in rows) and not any("議決結果" in row for row in rows):
            continue  # 日程など、賛否と関係のない表
        for row in rows:
            if row[4] == "議決結果":
                members = row[5 : 5 + SEATS]
        above = [head for top, head in heads if top < table.bbox[1]]
        if not above or len(set(members)) != SEATS:
            sys.exit("表の見出しか、議員の名前が読めません")
        head = above[-1]
        session = sessions.setdefault(head["id"], {**head, "issue": issue, "voters": members[:-1], "chair": members[-1], "rows": []})
        session["rows"] += [r for r in (read_row(row, SEATS - 1) for row in rows) if r]
    if len(sessions) != len(heads):
        sys.exit(f"見出しは{len(heads)}つ、読めた表は{len(sessions)}つです")
    return list(sessions.values())


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    for found in read_issue(sys.argv[1], int(sys.argv[2])):
        out = Path(sys.argv[3]) / f"{found['id']}.json"
        out.write_text(json.dumps(found, ensure_ascii=False, indent=1) + "\n")
        print(f"{out}: {len(found['rows'])}件")
