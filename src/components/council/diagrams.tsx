import type { ReactNode } from "react";
import { Down, Hall, People, Person } from "./icons";

const Figure = ({ caption, children }: { caption: string; children: ReactNode }) => (
  <figure className="rounded-2xl bg-wash px-4 py-5">
    <figcaption className="mb-3 text-center text-sm font-bold text-sub">{caption}</figcaption>
    {children}
  </figure>
);

function Box({ icon, children, strong }: { icon?: ReactNode; children: ReactNode; strong?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border-2 bg-white px-2 py-3 text-center leading-snug ${strong ? "border-brand" : "border-line"}`}
    >
      {icon && <span className={strong ? "text-brand" : "text-sub"}>{icon}</span>}
      {children}
    </div>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <span className="text-center text-sm font-bold text-brand">{children}</span>
);

/** 市民が、市長と議員を別々の選挙で選ぶ */
export function TwoVotes() {
  return (
    <Figure caption="市のしくみ：二元代表制">
      <div className="mx-auto w-40">
        <Box icon={<People />}>
          <b>市民</b>
        </Box>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {["選挙で選ぶ", "選挙で選ぶ"].map((label, i) => (
          <div key={i === 0 ? "mayor" : "council"} className="flex flex-col pt-2">
            <Label>{label}</Label>
            <Down />
          </div>
        ))}
        <Box icon={<Person />}>
          <b className="text-lg">市長</b>
          <span className="text-sm text-sub">決まったことを進める（執行機関）</span>
        </Box>
        <Box icon={<Hall />} strong>
          <b className="text-lg">市議会</b>
          <span className="text-sm text-sub">話し合って決める（議決機関）</span>
        </Box>
      </div>
    </Figure>
  );
}

/** 市長と市議会のやりとり */
export function Exchange() {
  return (
    <Figure caption="市長と市議会のやりとり">
      <div className="space-y-4 rounded-xl bg-white px-4 py-4 text-sm">
        <Arrow label="議案（予算・条例など）を出す" to="right" />
        <Arrow label="賛成・反対を決める、質問する" to="left" />
      </div>
    </Figure>
  );
}

function Arrow({ label, to }: { label: string; to: "left" | "right" }) {
  return (
    <div>
      <p className="text-center font-bold">{label}</p>
      <div className="flex items-center gap-3">
        <span className="shrink-0">市長</span>
        <span
          className={`flex min-w-0 flex-1 items-center text-brand ${to === "left" ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <span className="h-0.5 flex-1 bg-current" />
          <svg viewBox="0 0 10 12" className="h-3 w-2.5" aria-hidden="true">
            <path d="M0 0l10 6-10 6z" fill="currentColor" />
          </svg>
        </span>
        <span className="shrink-0">市議会</span>
      </div>
    </div>
  );
}

/** 国は、国民が国会議員だけを選ぶ */
export function NationalVotes() {
  return (
    <Figure caption="国のしくみ：議院内閣制">
      <div className="mx-auto max-w-60">
        <Box>
          <b>国民</b>
        </Box>
        <Down />
        <Box>
          <span className="text-sm text-brand">選挙で選ぶ</span>
          <b>国会議員</b>
        </Box>
        <Down />
        <Box>
          <span className="text-sm text-brand">国会が指名する</span>
          <b>内閣総理大臣</b>
        </Box>
      </div>
    </Figure>
  );
}

export interface FlowStep {
  name: string;
  items: readonly string[];
  /** 省くことがある段 */
  optional?: boolean;
  strong?: boolean;
}

/** 上から下への流れ */
export function Flow({ caption, steps }: { caption: string; steps: readonly FlowStep[] }) {
  return (
    <Figure caption={caption}>
      <ol className="mx-auto max-w-sm">
        {steps.map((step, i) => (
          <li key={`${step.name}${step.items[0]}`}>
            {i > 0 && <Down />}
            <div
              className={`rounded-xl border-2 bg-white px-4 py-3 text-center leading-snug ${step.strong ? "border-brand" : "border-line"} ${step.optional ? "border-dashed" : ""}`}
            >
              <b>{step.name}</b>
              {step.items.map((item) => (
                <span key={item} className="block text-sm text-sub">
                  {item}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}
