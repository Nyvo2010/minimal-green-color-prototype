import { useState, type ReactNode } from "react";
import { AppScreens } from "./AppScreens";

/* ---------------- Spec data ---------------- */

const v1Colors = [
  { name: "Ink", role: "Dark bg · or box on white", hex: "#121213", cls: "bg-ink text-paper" },
  { name: "Ink box", role: "Box on light", hex: "#1F1F21", cls: "bg-ink-box text-paper" },
  { name: "White", role: "Light bg", hex: "#FFFFFF", cls: "bg-paper text-ink ring-1 ring-ink/10" },
  { name: "Paper box", role: "Box on light · or on dark", hex: "#F2F2F3", cls: "bg-paper-box text-ink" },
  { name: "Forest", role: "Green, dark", hex: "#2C5F2D", cls: "bg-forest text-paper" },
  { name: "Moss", role: "Green, light", hex: "#97BC62", cls: "bg-moss text-ink" },
];

const v2Colors = [
  { name: "Ink", role: "Dark bg · or box on white", hex: "#121213", cls: "bg-ink text-paper" },
  { name: "Ink box", role: "Box on light", hex: "#1F1F21", cls: "bg-ink-box text-paper" },
  { name: "Paper", role: "Light bg (warm)", hex: "#FAF9F6", cls: "bg-paper text-ink ring-1 ring-ink/10" },
  { name: "Paper box", role: "Box on light · or on dark", hex: "#F0EFE9", cls: "bg-paper-box text-ink" },
  { name: "Forest", role: "Green, dark (v2)", hex: "#2D775B", cls: "bg-forest text-paper" },
  { name: "Moss", role: "Green, light (v2)", hex: "#68AD90", cls: "bg-moss text-ink" },
];

const v3Colors = [
  { name: "Ink", role: "Dark bg · or box on white", hex: "#121213", cls: "bg-ink text-paper" },
  { name: "Ink box", role: "Box on light", hex: "#1F1F21", cls: "bg-ink-box text-paper" },
  { name: "Paper", role: "Light bg (warm)", hex: "#FAF9F6", cls: "bg-paper text-ink ring-1 ring-ink/10" },
  { name: "Paper box", role: "Box on light · or on dark", hex: "#F0EFE9", cls: "bg-paper-box text-ink" },
  { name: "Forest", role: "Green, dark (v1↔v2 midpoint)", hex: "#2D6B44", cls: "bg-forest text-paper" },
  { name: "Moss", role: "Green, light (v1↔v2 midpoint)", hex: "#80B579", cls: "bg-moss text-ink" },
];

const v1Splashes = [
  { name: "Pink", hex: "#F4A9C4" },
  { name: "Orange", hex: "#F6A25E" },
  { name: "Lilac", hex: "#BDA9F2" },
  { name: "Sky", hex: "#A5D8F0" },
];

const v2Splashes = [
  { name: "Accent Green", hex: "#A7C790" },
  { name: "Accent Pink", hex: "#FCDCF4" },
  { name: "Accent Cyan", hex: "#DAF6FD" },
];

const v3Splashes = [
  { name: "Accent Green", hex: "#9DC672" },
  { name: "Accent Pink", hex: "#F5B3D5" },
  { name: "Accent Orange", hex: "#F7B380" },
];

/* ---------------- Helpers ---------------- */

function Gradient({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`grad ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs uppercase tracking-[0.14em] opacity-50">{children}</p>;
}

function DimLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`pointer-events-none whitespace-nowrap font-mono text-[9px] uppercase leading-none tracking-[0.08em] text-forest/70 ${className}`}
    >
      {children}
    </span>
  );
}

function PadInset({ inset = "inset-6", rounded = "rounded-2xl" }: { inset?: string; rounded?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute ${inset} ${rounded} border border-dashed border-forest/25`}
    />
  );
}

/* ---------------- Bento schematic ---------------- */

const GRAD_RULES: Array<[string, string]> = [
  ["Placement", "A strip flush to the top of the exam page, a card, or a panel. Never behind content."],
  ["Strength", "Full opacity, edge to edge. The gradient is the surface, not a wash over one."],
  ["Count", "Selected pages only, at most one per page — never the page behind content."],
  ["Colour", "Green builds it. Pink and orange sit inside the mesh, never on their own."],
];

const BRAND_RULES = [
  {
    term: "Surface",
    principle: "Paper is the page. White is the object.",
    rules: [
      "White cards on paper, one 1px ink/10 edge.",
      "16px for cards, 12px for anything inside one.",
      "No drop shadows. Depth comes from the hairline.",
    ],
  },
  {
    term: "Colour",
    principle: "Green means action. Nothing else is loud.",
    rules: [
      "Forest: primary action, active state, links.",
      "Moss: secondary fill, progress, the next session.",
      "Pink and orange live inside the mesh only.",
    ],
  },
  {
    term: "Type",
    principle: "Serif names. Sans runs the interface.",
    rules: [
      "Newsreader for titles, session names and numbers.",
      "Inter 400/500 for labels, body and buttons.",
      "Hierarchy by opacity — never extra greys.",
    ],
  },
  {
    term: "Gradient",
    principle: "A surface on selected pages, at full strength.",
    rules: [
      "The exam cover is a strip flush to the top edge. The onboarding step sets its card on a rounded panel.",
      "Elsewhere it is a card: the dashboard suggestion. Never the page behind content.",
      "Never text, fill, icon, or a hint of a wash.",
    ],
  },
];

function BrandRules() {
  return (
    <div className="mt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div>
          <Label>Brand in use</Label>
          <h2 className="serif text-[1.8rem] leading-tight">How the brand behaves.</h2>
        </div>
        <p className="max-w-[42ch] text-sm leading-relaxed opacity-55">
          Four rules for applying it in product UI: one surface system, green for action, serif for
          names, and the gradient treated as an object rather than a backdrop.
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {BRAND_RULES.map((r) => (
          <div key={r.term} className="rounded-2xl bg-white p-6 ring-1 ring-ink/10">
            <p className="text-[10px] uppercase tracking-[0.14em] text-forest">{r.term}</p>
            <p className="serif mt-2 text-[1.35rem] leading-tight">{r.principle}</p>
            <ul className="mt-4 space-y-2">
              {r.rules.map((rule) => (
                <li key={rule} className="flex gap-2.5 text-xs leading-relaxed opacity-70">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function GradientRules({ v4 }: { v4: boolean }) {
  return (
    <>
      <p className="mt-3 max-w-[62ch] text-xs leading-relaxed opacity-55">
        The gradient is a surface, not a tint, and only some pages carry one: a strip flush to the
        top of the exam page, or a card at full strength. Never every page, never behind content.
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {GRAD_RULES.map(([term, detail]) => (
          <div key={term} className={`rounded-2xl p-4 ${v4 ? "bg-white ring-1 ring-ink/10" : "bg-paper-box"}`}>
            <p className="text-[10px] uppercase tracking-[0.14em] text-forest">{term}</p>
            <p className="mt-1.5 text-xs leading-relaxed opacity-65">{detail}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function BentoSchematic({ v4 }: { v4: boolean }) {
  return (
    <div className="mt-12">
      <Label>Layout · bento & spacing</Label>
      <div className={`rounded-2xl p-6 sm:p-8 ${v4 ? "bg-white ring-1 ring-ink/10" : "bg-paper-box"}`}>
        <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-[1fr_1rem_1fr]">
          <div className="hidden sm:block" aria-hidden />
          <div className="relative hidden h-6 items-end justify-center sm:flex">
            <DimLabel className="absolute top-0 left-1/2 -translate-x-1/2">gap 16</DimLabel>
            <div className="h-2.5 w-full border-x border-b border-forest/40" />
          </div>
          <div className="hidden sm:block" aria-hidden />

          {/* Card with a nested box */}
          <div className={`relative rounded-2xl bg-paper p-7 ${v4 ? "ring-1 ring-ink/10" : ""}`}>
            <PadInset inset="inset-7" />

            <span
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-6 w-6 rounded-tl-2xl border-l border-t border-forest/40"
            />
            <DimLabel className="absolute left-7 top-3.5 -translate-y-1/2">r 16</DimLabel>

            <div className="pointer-events-none absolute left-1/2 top-0 flex h-7 -translate-x-1/2 items-center">
              <span className="relative h-7 w-px bg-forest/40">
                <span className="absolute left-1/2 top-0 h-px w-1.5 -translate-x-1/2 bg-forest/40" />
                <span className="absolute left-1/2 bottom-0 h-px w-1.5 -translate-x-1/2 bg-forest/40" />
              </span>
              <DimLabel className="ml-1.5">pad 28</DimLabel>
            </div>

            <div className="relative">
              <div className={`relative rounded-xl bg-paper-box p-3 ${v4 ? "ring-1 ring-ink/10" : ""}`}>
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 rounded-bl-xl border-b border-l border-forest/40"
                />
                <DimLabel className="absolute bottom-1 left-4">r 12</DimLabel>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium">Sessions</span>
                  <span className="serif text-2xl leading-none">1.2k</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden sm:block" aria-hidden />

          {/* Accent card */}
          <div className="relative rounded-2xl bg-forest p-7 text-paper">
            <p className="serif text-3xl leading-tight">
              Green leads. <span className="opacity-60">White holds it down.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- UI preview (rendered once per mode) ---------------- */

function Preview({ mode }: { mode: "light" | "dark" }) {
  const dark = mode === "dark";
  const [tab, setTab] = useState("Overview");

  const page = dark ? "bg-ink text-paper" : "bg-paper text-ink";
  const card = dark ? "bg-ink-box ring-1 ring-paper/10" : "bg-white ring-1 ring-ink/10";
  const well = dark ? "bg-ink ring-1 ring-paper/10" : "bg-paper-box";
  const fieldBg = dark ? "bg-ink ring-1 ring-paper/15" : "bg-white ring-1 ring-ink/10";
  const primary = dark ? "bg-moss text-ink" : "bg-forest text-paper";
  const ghost = dark
    ? "bg-ink-box text-paper ring-1 ring-paper/15"
    : "bg-white text-ink ring-1 ring-ink/10";
  const accentText = dark ? "text-moss" : "text-forest";
  const muted = dark ? "text-paper/50" : "text-ink/50";
  const faint = dark ? "text-paper/40" : "text-ink/40";
  const hairline = dark ? "border-paper/10" : "border-ink/10";

  const CheckIcon = () => (
    <svg
      viewBox="0 0 24 24"
      className="h-2.5 w-2.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );

  return (
    <div className={`${page} px-6 py-16 sm:px-10`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="serif text-5xl sm:text-6xl">{dark ? "Dark mode preview" : "Light mode preview"}</h2>
          <p className="max-w-[36ch] text-sm leading-relaxed opacity-50">
            The same controls the screens are built from — nothing that does not appear in the
            product.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-12">
          {/* Actions */}
          <div className={`${card} rounded-2xl p-6 lg:col-span-7`}>
            <Label>Actions</Label>
            <div className="flex flex-wrap items-center gap-2.5">
              <button className={`${primary} rounded-lg px-4 py-2.5 text-[13px] font-medium transition hover:opacity-90`}>
                Create account
              </button>
              <button className={`${ghost} rounded-lg px-4 py-2.5 text-[13px] font-medium transition hover:opacity-90`}>
                Log in
              </button>
              <button className={`${accentText} px-1 py-2 text-[13px] font-medium transition hover:opacity-70`}>
                Reschedule
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl">
              <Gradient className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                <p className="text-[12px] text-paper/85">Today&apos;s suggestion</p>
                <button className="flex items-center gap-2.5 rounded-lg bg-paper px-3.5 py-2 text-[12px] font-medium text-forest transition hover:opacity-90">
                  Start session · 40 min
                </button>
              </Gradient>
            </div>

            <p className={`mt-4 text-[12px] leading-relaxed ${muted}`}>
              Forest is the action; on the gradient the button turns Paper. A link is green text,
              never a pill.
            </p>
          </div>

          {/* Fields */}
          <div className={`${card} rounded-2xl p-6 lg:col-span-5`}>
            <Label>Fields</Label>
            <div className="space-y-2">
              <input
                placeholder="Email"
                className={`${fieldBg} w-full rounded-lg px-4 py-3 text-[14px] outline-none placeholder:opacity-40 focus:ring-2 ${dark ? "focus:ring-moss" : "focus:ring-forest"}`}
              />
              <input
                type="password"
                placeholder="Password"
                className={`${fieldBg} w-full rounded-lg px-4 py-3 text-[14px] outline-none placeholder:opacity-40 focus:ring-2 ${dark ? "focus:ring-moss" : "focus:ring-forest"}`}
              />
            </div>
            <p className={`mt-3 text-[11px] ${faint}`}>6 character minimum</p>
          </div>

          {/* Tabs and chips */}
          <div className={`${card} rounded-2xl p-6 lg:col-span-5`}>
            <Label>Tabs &amp; sessions</Label>
            <div className={`${well} inline-flex gap-0.5 rounded-[10px] p-1`}>
              {["Overview", "Calendar", "Study plan"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12px] transition ${
                    tab === t
                      ? dark
                        ? "bg-paper-box font-medium text-ink"
                        : "bg-white font-medium text-ink ring-1 ring-ink/10"
                      : muted
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 text-[12px] leading-[1.45]">
              <span className={`${ghost} rounded-[10px] px-2.5 py-2`}>
                <span className="block">Wed 16 Dec</span>
                <span className={`block ${muted}`}>40 min</span>
              </span>
              <span
                className={`rounded-[10px] bg-moss/10 px-2.5 py-2 ring-1 ${
                  dark ? "text-moss ring-moss/40" : "text-forest ring-forest/40"
                }`}
              >
                <span className="block font-medium">Fri 11 Dec</span>
                <span className="block">40 min</span>
              </span>
              <span
                className={`rounded-[10px] px-2.5 py-2 line-through ${
                  dark
                    ? "bg-paper/5 text-paper/30 decoration-paper/20"
                    : "bg-paper-box text-ink/40 decoration-ink/20"
                }`}
              >
                <span className="block">Sun 13 Dec</span>
                <span className="block opacity-60">40 min</span>
              </span>
            </div>
          </div>

          {/* Rows */}
          <div className={`${card} rounded-2xl p-6 lg:col-span-7`}>
            <Label>List rows</Label>
            <div className={`overflow-hidden rounded-xl ${well}`}>
              {[
                ["Reflect on Mathematics exam", "5 min · best while it's fresh", "Start"],
                ["Follow Worked Examples", "Geography · didn't happen yesterday", "Reschedule"],
              ].map(([title, meta, action], i) => (
                <div
                  key={title}
                  className={`flex items-center justify-between gap-4 px-4 py-3 ${i > 0 ? `border-t ${hairline}` : ""}`}
                >
                  <div>
                    <p className="text-[13px] font-medium">{title}</p>
                    <p className={`mt-0.5 text-[12px] ${muted}`}>{meta}</p>
                  </div>
                  <span className={`shrink-0 text-[12px] font-medium ${accentText}`}>{action}</span>
                </div>
              ))}
            </div>
            <p className={`mt-4 flex items-center gap-1.5 text-[12px] ${muted}`}>
              <CheckIcon />
              Dividers inside the card, never boxes inside boxes.
            </p>
          </div>

          {/* Gradient cover strip */}
          <div className={`${card} overflow-hidden rounded-2xl lg:col-span-12`}>
            <Gradient className="px-7 pb-7 pt-6 text-paper">
              <span className="inline-flex rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-forest">
                Geography
              </span>
              <p className="serif mt-2.5 text-[1.9rem] leading-tight">Geography exam</p>
              <p className="mt-1.5 text-[12px] text-paper/80">In 5 days · 3 sessions left</p>
            </Gradient>
            <div className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t px-6 py-4 ${hairline}`}>
              <p className="text-[13px] font-medium">Cover strip</p>
              <p className={`text-[12px] ${muted}`}>
                Selected pages only, full strength, flush to the top edge — never behind the plan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Spec Page ---------------- */

const base = import.meta.env.BASE_URL;

export default function SpecPage({ version }: { version: "v1" | "v2" | "v3" | "v4" }) {
  const colors = version === "v1" ? v1Colors : version === "v2" ? v2Colors : v3Colors;
  const splashes = version === "v1" ? v1Splashes : version === "v2" ? v2Splashes : v3Splashes;
  const versionLabel =
    version === "v1"
      ? "v1 (Original)"
      : version === "v2"
        ? "v2 (Current)"
        : version === "v3"
          ? "v3 (Midpoint greens)"
          : "v4 (Notion rules, opaque gradient)";
  const versions = ["v1", "v2", "v3", "v4"] as const;
  const isV4 = version === "v4";

  return (
    <div className="bg-paper text-ink min-h-screen">
      <header className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="serif text-5xl sm:text-6xl">Palette & type</h1>
          <nav className="flex gap-2">
            {versions.map((v) => (
              <a
                key={v}
                href={`${base}${v}/`}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition hover:opacity-70 ${
                  version === v ? "bg-forest text-paper" : ""
                }`}
              >
                {v}
              </a>
            ))}
          </nav>
        </div>

        <p className="mb-8 text-sm opacity-50">Viewing: {versionLabel}</p>

        <div className="mt-14">
          <Label>Colours</Label>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
            {colors.map((c) => (
              <div key={c.hex} className={`${c.cls} flex h-44 flex-col justify-end rounded-2xl p-4`}>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs leading-snug opacity-60">{c.role}</p>
                <p className="mt-1 font-mono text-xs opacity-60">{c.hex}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-2">
          <div className={`rounded-2xl p-7 ${isV4 ? "bg-white ring-1 ring-ink/10" : "bg-paper-box"}`}>
            <Label>Display · Newsreader</Label>
            <p className="serif text-6xl leading-none">
              Aa <span className="italic text-forest">Aa</span>
            </p>
            <p className="serif mt-4 text-2xl opacity-70">Headings, numbers, quiet statements.</p>
          </div>
          <div className={`rounded-2xl p-7 ${isV4 ? "bg-white ring-1 ring-ink/10" : "bg-paper-box"}`}>
            <Label>Interface · Inter</Label>
            <p className="text-6xl font-medium leading-none tracking-tight">
              Aa <span className="font-normal opacity-50">Aa</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed opacity-70">
              Body text, buttons, labels and everything else in the interface. Regular and medium weights only.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Label>Gradients</Label>
          <Gradient className="h-36 rounded-2xl" />
          {version === "v4" ? (
            <GradientRules v4={isV4} />
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <span className="opacity-50">Green and white lead. Splashes only:</span>
              {splashes.map((s) => (
                <span key={s.hex} className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: s.hex }} />
                  <span className="opacity-70">
                    {s.name} <span className="font-mono opacity-60">{s.hex}</span>
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>

        <BentoSchematic v4={isV4} />

        {isV4 && <BrandRules />}
      </header>

      {version === "v4" && <AppScreens />}

      <Preview mode="light" />
      <Preview mode="dark" />
    </div>
  );
}
