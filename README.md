# こうし議会のみかた

合志市議会（熊本県）で何が決まったか、どの議員が賛成・反対したかを、公式資料をもとにまとめる静的サイト。運営：合志市議会を読む会。

```
npm install
npm run dev     # http://127.0.0.1:3460
npm run check   # 型・lint・テスト・書き出し・出さない言葉の確かめ
```

## もとにしたもの

[mirai-gikai-tagawa](https://github.com/Suuuisui/mirai-gikai-tagawa)（commit `c06c7f7`、2026-12-26）を、2027-01-01 に合志市向けに改変した。その元は [mirai-gikai](https://github.com/team-mirai/mirai-gikai)。データベース・管理画面・会話の機能・田川市のデータを外し、静的サイトに作り変えている。元の記録は git の履歴に残してある。

「市議会のしくみ」の5ページ（`src/app/council/`、`src/components/council/`、`src/data/council-guide.ts`）とトップの形（`src/components/{hero,today}.tsx`）は、[mirai-gikai-kasama](https://github.com/mirai-gikai-kasama-city/mirai-gikai-kasama)（commit `be86c14`、AGPL-3.0）の構成・図・文章をもとに、2027-01-01 に合志市の条例と資料の内容で作り直した。

ライセンスは AGPL-3.0（`LICENSE`）。このサイトは、政党チームみらいが運営しているものではない。守ることは `FORK_GUIDELINES.md`。

共有画像の文字は Noto Sans JP（SIL Open Font License、`assets/OFL.txt`）。
