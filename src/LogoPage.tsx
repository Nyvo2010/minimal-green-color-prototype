import type { ReactNode } from "react";
import logoSvg from "../logo.svg?raw";

/* The mark lives in logo.svg. Inline it so the fill can follow `currentColor`;
   the fixed pixel dimensions are dropped and CSS takes over. */
const MARK = logoSvg
  .replace(/<title[^>]*>.*?<\/title>/s, "")
  .replace(/<desc[^>]*>.*?<\/desc>/s, "")
  .replace(/aria-labelledby="[^"]*"/, "")
  .replace(/<g fill="#[0-9a-fA-F]{3,8}"/, '<g fill="currentColor"')
  .replace(/stroke="#[0-9a-fA-F]{3,8}"/, 'stroke="currentColor"')
  .replace(/\swidth="\d+(?:\.\d+)?"\sheight="\d+(?:\.\d+)?"/, "");

function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`logo inline-block shrink-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: MARK }}
    />
  );
}

type LockupSize = "xs" | "sm" | "md" | "lg";

/* The orb sits on the word's baseline. Inline-block baselines are their bottom
   edge, so the mark is bottom-aligned to the cap line without extra nudging. */
const LOCKUPS: Record<LockupSize, string> = {
  xs: "text-[1.15rem]",
  sm: "text-[1.65rem]",
  md: "text-[2.3rem] sm:text-[2.7rem]",
  lg: "text-[clamp(3rem,9.5vw,6.6rem)]",
};

function Lockup({
  size = "md",
  word = "Session",
  className = "",
  markClassName = "",
}: {
  size?: LockupSize;
  word?: string;
  className?: string;
  markClassName?: string;
}) {
  return (
    <span
      className={`inline-flex items-baseline gap-[0.22em] whitespace-nowrap ${LOCKUPS[size]} ${className}`}
    >
      <span className="serif leading-[0.9]">{word}</span>
      <Logo className={`h-[0.82em] w-[0.82em] ${markClassName}`} />
    </span>
  );
}

function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] uppercase leading-none tracking-[0.14em] opacity-50 ${className}`}>
      {children}
    </p>
  );
}

function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-[10px] leading-none tracking-[0.01em] ${className}`}>{children}</p>;
}

function Gradient({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`grad ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function SectionHead({
  label,
  title,
  note,
}: {
  label: string;
  title: ReactNode;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
      <div>
        <Label>{label}</Label>
        <h2 className="serif mt-3 text-[2rem] leading-[1.05] sm:text-[2.6rem]">{title}</h2>
      </div>
      {note && <p className="max-w-[36ch] text-sm leading-relaxed opacity-55 sm:pb-1.5">{note}</p>}
    </div>
  );
}

function GroundCard({
  label,
  meta,
  surface,
  mark,
  labelClass = "",
  metaClass = "opacity-45",
}: {
  label: string;
  meta: string;
  surface: string;
  mark: string;
  labelClass?: string;
  metaClass?: string;
}) {
  return (
    <div className={`flex min-h-[228px] flex-col justify-between rounded-3xl p-6 sm:p-7 ${surface}`}>
      <Label className={labelClass}>{label}</Label>
      <div className="flex flex-1 items-center justify-center py-8">
        <Lockup size="md" markClassName={mark} />
      </div>
      <Mono className={metaClass}>{meta}</Mono>
    </div>
  );
}

const RULES: Array<[string, string]> = [
  ["Alignment", "The orb follows the name and sits on its baseline, never centred above it."],
  ["Gap", "0.22em between the last letter and the orb — the space of one narrow letter."],
  ["Clear space", "Half the orb's width on every side, and never less than 24px."],
  ["Minimum", "120px for the lockup. Below that, set the mark on its own."],
  ["Never", "No outlines, rotation, stretching, or a second fill on the orb."],
];

const SIZES = [
  { px: "64px", cls: "h-16 w-16" },
  { px: "40px", cls: "h-10 w-10" },
  { px: "24px", cls: "h-6 w-6" },
  { px: "16px", cls: "h-4 w-4" },
];

/* ---------------- Page ---------------- */

export default function LogoPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="mx-auto max-w-[1152px] px-6 py-14 sm:px-10 sm:py-20">
        {/* Header */}
        <header>
          <div className="flex items-center justify-between gap-6">
            <Label>Brand · Logo</Label>
            <a
              href="../"
              className="text-[11px] uppercase tracking-[0.14em] opacity-50 transition-opacity hover:opacity-100"
            >
              ← All versions
            </a>
          </div>

          <h1 className="serif mt-8 max-w-[17ch] text-5xl leading-[1.02] sm:text-6xl">
            One mark, <span className="opacity-50">every surface.</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-sm leading-relaxed opacity-65">
            The orb sits to the right of the name, level with the word. Together they are the
            lockup — nothing added, nothing stretched, no second colour invented.
          </p>
        </header>

        {/* Primary lockup */}
        <section className="mt-12 overflow-hidden rounded-3xl bg-ink text-paper">
          <div className="grid min-h-[300px] place-items-center px-6 py-20 sm:min-h-[360px] sm:py-24">
            <Lockup size="lg" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-paper/10 px-6 py-4 sm:px-8">
            <Label className="opacity-45">Primary lockup</Label>
            <Mono className="opacity-45">Newsreader 430 · orb 0.82em · paper on ink</Mono>
          </div>
        </section>

        {/* Construction */}
        <section className="mt-16 sm:mt-20">
          <SectionHead
            label="Construction"
            title="Two parts, one baseline."
            note="The wordmark is set live in Newsreader so it always tracks with the type scale. The orb is the only fixed asset."
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl bg-paper-box p-5 sm:p-7">
              <div className="relative grid min-h-[220px] place-items-center rounded-2xl bg-paper px-8 py-14">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-6 rounded-xl border border-dashed border-forest/30"
                />
                <Lockup size="md" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <Mono className="text-forest/70">Clear space · 0.5 × orb</Mono>
                <Mono className="text-forest/70">Baseline · shared</Mono>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-paper-box p-6 sm:p-7">
              <Label>Rules</Label>
              <dl className="mt-4 divide-y divide-ink/10 border-t border-ink/10">
                {RULES.map(([term, detail]) => (
                  <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3.5">
                    <dt className="text-[10px] uppercase leading-[1.6] tracking-[0.12em] text-forest">
                      {term}
                    </dt>
                    <dd className="text-xs leading-[1.6] opacity-65">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Colourways */}
        <section className="mt-16 sm:mt-20">
          <SectionHead
            label="Lockups"
            title="Four grounds."
            note="Paper and ink lead. Forest and moss carry the accent surfaces. The orb follows the word, except on moss where ink keeps the edge."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <GroundCard
              label="Paper ground"
              meta="Paper #FAF9F6 · Forest #2D6B44"
              surface="bg-paper ring-1 ring-ink/10"
              mark="text-forest"
            />
            <GroundCard
              label="Ink ground"
              meta="Ink #121213 · Paper #FAF9F6"
              surface="bg-ink text-paper"
              mark="text-paper"
              metaClass="opacity-50"
            />
            <GroundCard
              label="Forest ground"
              meta="Forest #2D6B44 · Paper #FAF9F6"
              surface="bg-forest text-paper"
              mark="text-paper"
              metaClass="opacity-60"
            />
            <GroundCard
              label="Moss ground"
              meta="Moss #80B579 · Ink #121213"
              surface="bg-moss text-ink"
              mark="text-ink"
              metaClass="opacity-55"
            />
          </div>
        </section>

        {/* The mark alone */}
        <section className="mt-16 sm:mt-20">
          <SectionHead
            label="The mark"
            title="Standing alone."
            note="Where the name is already on screen — a favicon, an app icon, an avatar — the orb carries the brand by itself."
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-3xl bg-paper-box p-5 sm:p-7">
              <div className="relative grid min-h-[280px] place-items-center rounded-2xl bg-paper py-12">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-8 rounded-xl border border-dashed border-forest/25"
                />
                <Logo className="h-36 w-36 text-forest sm:h-44 sm:w-44" />
              </div>
              <div className="mt-4 px-1">
                <Mono className="text-forest/70">Forest #2D6B44 · paper ground</Mono>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-paper-box p-6 sm:p-7">
              <Label>Sizes</Label>

              <div className="flex flex-1 items-end gap-8 py-10">
                {SIZES.map((s) => (
                  <div key={s.px} className="flex flex-col items-center gap-4">
                    <span className="flex h-16 items-end">
                      <Logo className={`${s.cls} text-ink`} />
                    </span>
                    <Mono className="opacity-45">{s.px}</Mono>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed opacity-55">
                The inset zero stays open down to 16px. Below that, drop the mark rather than let the
                gap close up.
              </p>
            </div>
          </div>
        </section>

        {/* Signature surface */}
        <section className="mt-16 sm:mt-20">
          <SectionHead
            label="Signature surface"
            title="One gradient moment."
            note="Reserved for a single surface per page. The lockup stays paper — the ground does the work."
          />

          <Gradient className="mt-8 overflow-hidden rounded-3xl text-paper">
            <div className="relative flex min-h-[300px] flex-col justify-between p-6 sm:min-h-[340px] sm:p-8">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_75%_at_50%_52%,rgba(18,18,19,0.55)_0%,rgba(18,18,19,0.22)_55%,transparent_80%)]"
              />
              <div className="relative flex flex-wrap items-center gap-4">
                <Label className="opacity-70">Gradient · paper lockup</Label>
                <Mono className="opacity-50">Grain on</Mono>
              </div>
              <div className="relative grid place-items-center py-10">
                <Lockup size="lg" />
              </div>
            </div>
          </Gradient>
        </section>

        <footer className="mt-16 flex items-center justify-between gap-4 border-t border-ink/10 pt-6 sm:mt-20">
          <Lockup size="xs" className="opacity-45" />
          <span className="text-[11px] uppercase tracking-[0.14em] opacity-40">v3 palette</span>
        </footer>
      </div>
    </div>
  );
}
