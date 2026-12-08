import type { ReactNode } from "react";

/* ---------------- Shared bits ---------------- */

function Grad({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`grad ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function Frame({
  label,
  meta,
  children,
}: {
  label: string;
  meta: string;
  children: ReactNode;
}) {
  return (
    <figure className="mt-6">
      {/* 20px frame, 8px mat, 12px screen — radii nest concentrically */}
      <div className="rounded-[20px] bg-white p-2 ring-1 ring-ink/10">
        <div className="overflow-hidden rounded-xl bg-paper">{children}</div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-1">
        <span className="text-[11px] uppercase tracking-[0.14em] opacity-50">{label}</span>
        <span className="font-mono text-[10px] opacity-40">{meta}</span>
      </figcaption>
    </figure>
  );
}

function GoogleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.344-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989z" />
    </svg>
  );
}

function ElaborationIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 14a3 3 0 0 1-3 3H9l-5 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z" />
      <path d="M9.5 8.5a2 2 0 1 1 2.9 1.8c-.5.3-.9.7-.9 1.2" />
      <path d="M11.5 14h.01" />
    </svg>
  );
}

function QuestionsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 4h6a1 1 0 0 1 1 1v15l-4-2.5L8 20V5a1 1 0 0 1 1-1z" />
      <path d="M10.5 9.5h3" />
    </svg>
  );
}

const field =
  "w-full rounded-lg bg-white px-4 py-3 text-[14px] ring-1 ring-ink/10 outline-none placeholder:text-ink/40 focus:ring-2 focus:ring-forest";

/* ---------------- Auth ---------------- */

function AuthScreen() {
  return (
    <div className="bg-paper p-3">
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="flex items-center justify-center px-6 py-12 sm:px-8">
        <div className="w-full max-w-[316px]">
          <p className="text-[10px] uppercase tracking-[0.18em] text-ink/50">Session10</p>
          <h3 className="serif mt-3.5 text-[2.1rem] leading-[1.05]">Create your account</h3>

          <button
            type="button"
            className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-lg bg-white py-3 text-[13px] font-medium ring-1 ring-ink/10 transition hover:bg-paper-box"
          >
            <GoogleMark className="h-3.5 w-3.5 opacity-70" />
            Continue with Google
          </button>

          <p className="my-5 text-center text-[12px] text-ink/40">or</p>

          <div className="space-y-2.5">
            <input aria-label="Email" placeholder="Email" className={field} />
            <input aria-label="Password" type="password" placeholder="Password" className={field} />
          </div>

          <button
            type="button"
            className="mt-5 w-full rounded-lg bg-forest py-3 text-[13px] font-medium text-paper transition hover:opacity-90"
          >
            Create account
          </button>

          <p className="mt-6 text-center text-[12px] text-ink/50">
            Already have an account? <span className="text-forest">Log in</span>
          </p>
        </div>
      </div>

        <Grad className="hidden rounded-xl p-8 text-paper ring-1 ring-ink/10 lg:flex lg:min-h-[406px]">
          <div className="flex h-full w-full items-end">
            <p className="serif max-w-[19ch] text-[1.9rem] leading-[1.22]">
              An academic organisation system to get you ready for exams.
            </p>
          </div>
        </Grad>
      </div>
    </div>
  );
}

/* ---------------- Onboarding ---------------- */

const SUBJECTS = ["Mathematics", "Geography", "English", "Biology", "Chemistry", "History"];

function OnboardingScreen() {
  return (
    <div className="bg-paper p-6 sm:p-8">
      <Grad className="rounded-xl p-6 sm:p-10">
        <div className="grid min-h-[340px] place-items-center">
          <div className="w-full max-w-[420px] rounded-2xl bg-paper p-5 ring-1 ring-ink/10">
          <div className="flex gap-2">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-[3px] flex-1 rounded-full ${i < 2 ? "bg-forest" : "bg-ink/10"}`}
              />
            ))}
          </div>
          <p className="mt-3 text-[11px] text-ink/50">2 of 4</p>
          <h3 className="serif mt-1 text-[1.5rem] leading-tight">What are you studying for?</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <span
                key={s}
                className={`rounded-full bg-white px-3 py-1.5 text-[12px] ring-1 ${
                  s === "Geography"
                    ? "font-medium text-forest ring-forest/50"
                    : "text-ink ring-ink/15"
                }`}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-between">
            <button type="button" className="text-[12px] text-ink/55 transition hover:text-ink">
              Back
            </button>
            <button
              type="button"
              className="rounded-lg bg-forest px-3.5 py-2 text-[12px] font-medium text-paper transition hover:opacity-90"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </Grad>
    </div>
  );
}

/* ---------------- Dashboard ---------------- */

const TODAY = [
  { title: "Reflect on Mathematics exam", meta: "5 min · best while it's fresh", action: "Start" },
  { title: "Follow Worked Examples", meta: "Geography · didn't happen yesterday", action: "Reschedule" },
  { title: "Revise Weaknesses", meta: "Geography · didn't happen yesterday", action: "Reschedule" },
];

function DashboardScreen() {
  return (
    <div className="bg-paper px-6 py-12 sm:py-14">
      <div className="mx-auto max-w-[550px]">
        <h3 className="serif text-center text-[2.15rem] leading-tight">Good afternoon, Ava</h3>
        <p className="mt-2 text-center text-[12px] text-ink/50">Monday 7 December</p>

        {/* One gradient, fully opaque, filling the card edge to edge */}
        <Grad className="mt-8 rounded-xl px-6 pb-6 pt-5 text-paper">
          <div>
            <p className="text-[12px] font-medium text-paper/85">Today&apos;s suggestion</p>
            <h4 className="serif mt-1 text-[1.5rem] leading-tight">Elaboration Method</h4>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-paper/90">
              <span className="rounded-md bg-white/25 px-2 py-0.5 text-[11px] font-medium">
                Geography
              </span>
              <span>Phase 1 · Understanding Content</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-6">
              <button
                type="button"
                className="flex items-center gap-3 rounded-lg bg-paper px-4 py-2.5 text-[13px] font-medium text-forest transition hover:opacity-90"
              >
                Start session · 40 min
              </button>
              <button type="button" className="text-[13px] font-medium text-paper">
                View plan
              </button>
            </div>
          </div>
        </Grad>

        <p className="mt-10 text-[12px] text-ink/55">Today</p>
        <div className="mt-3 divide-y divide-ink/10 overflow-hidden rounded-xl bg-white ring-1 ring-ink/10">
          {TODAY.map((row) => (
            <div key={row.title} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="text-[14px] font-medium">{row.title}</p>
                <p className="mt-0.5 text-[12px] text-ink/50">{row.meta}</p>
              </div>
              <button
                type="button"
                className={`shrink-0 text-[12px] font-medium ${
                  row.action === "Start" ? "text-forest" : "text-forest/80"
                }`}
              >
                {row.action}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Exam page ---------------- */

type Chip = { day: string; time: string; state?: "next" | "muted" };
type Technique = {
  name: string;
  icon: "elaboration" | "questions";
  tag?: string;
  copy: string;
  chips: Chip[];
  tint: string;
};

const TECHNIQUES: Technique[] = [
  {
    name: "Elaboration Method",
    icon: "elaboration",
    tag: "Advanced",
    copy: "Ask why and how questions about the topic and write detailed answers linking to what you already know.",
    chips: [
      { day: "Fri 11 Dec", time: "40 min", state: "muted" },
      { day: "Fri 11 Dec", time: "40 min", state: "next" },
      { day: "Sun 13 Dec", time: "40 min", state: "muted" },
      { day: "Sun 13 Dec", time: "40 min" },
    ],
    tint: "bg-moss/20 text-forest/70",
  },
  {
    name: "Practice Questions",
    icon: "questions",
    copy: "Work through practice questions on this topic and check your answers.",
    chips: [
      { day: "Wed 16 Dec", time: "40 min" },
      { day: "Fri 18 Dec", time: "40 min" },
    ],
    tint: "bg-paper-box text-ink/40",
  },
];

const PHASES = [
  { name: "Understanding Content", dates: "10 Dec – 19 Dec", now: true },
  { name: "Memorization", dates: "20 Dec – 24 Dec" },
  { name: "Exam Style Responses", dates: "25 Dec – 27 Dec" },
  { name: "Exam Timing & Accuracy", dates: "28 Dec – 30 Dec" },
];

const TABS = ["Overview", "Calendar", "Study plan", "Readiness", "Notes"];

function ExamScreen() {
  return (
    <div className="bg-paper">
      {/* The cover: one opaque strip, flush to the top edge, never behind the plan */}
      <Grad className="px-6 pb-11 pt-10 sm:px-9 sm:pb-12 sm:pt-11">
        <div className="mx-auto max-w-[900px]">
          <span className="inline-flex rounded-full bg-paper px-3 py-1.5 text-[11px] font-medium text-forest">
            Geography
          </span>
          <h3 className="serif mt-3.5 text-[2.6rem] leading-[1.02] tracking-[-0.025em] text-paper">
            Geography exam
          </h3>
          <p className="mt-2.5 text-[13px] text-paper/80">In 5 days · 3 sessions left</p>
        </div>
      </Grad>

      <div className="px-6 pb-9 pt-7 sm:px-9">
        <div className="mx-auto max-w-[900px]">
          <div className="overflow-x-auto">
            <div className="inline-flex gap-0.5 rounded-[10px] bg-paper-box p-1">
              {TABS.map((t, i) => (
                <span
                  key={t}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] ${
                    i === 0
                      ? "bg-white font-medium ring-1 ring-ink/10"
                      : "text-ink/55"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PHASES.map((p, i) => (
              <div
                key={p.name}
                className={`rounded-[10px] bg-white p-3.5 ring-1 ${
                  p.now ? "ring-forest/50" : "ring-ink/10"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em]">
                  <span className="text-ink/45">Phase {i + 1}</span>
                  {p.now && <span className="text-forest">Now</span>}
                </div>
                <p className="mt-1.5 text-[14px] font-medium leading-tight">{p.name}</p>
                <p className="mt-1 text-[12px] text-ink/50">{p.dates}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[15px] font-medium">Understanding Content</p>
            <p className="text-[12px] text-ink/45">2 techniques</p>
          </div>

          <div className="mt-3.5 grid gap-3 lg:grid-cols-2">
            {TECHNIQUES.map((t) => (
              <div
                key={t.name}
                className="flex flex-col rounded-[10px] bg-white p-4 ring-1 ring-ink/10"
              >
                <div className="flex gap-3">
                  <span
                    className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg ${t.tint}`}
                  >
                    {t.icon === "elaboration" ? <ElaborationIcon /> : <QuestionsIcon />}
                  </span>
                  <div>
                    <p className="flex flex-wrap items-center gap-2 text-[14px] font-medium">
                      {t.name}
                      {t.tag && (
                        <span className="rounded-md bg-paper-box px-1.5 py-0.5 text-[11px] font-normal text-ink/60">
                          {t.tag}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 max-w-[52ch] text-[12px] leading-[1.55] text-ink/55">
                      {t.copy}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {t.chips.map((c, i) => (
                    <div
                      key={`${c.day}-${i}`}
                      className={`rounded-[10px] px-2.5 py-2 text-[12px] leading-[1.45] ${
                        c.state === "next"
                          ? "bg-moss/10 text-forest ring-1 ring-forest/40"
                          : c.state === "muted"
                            ? "bg-paper-box text-ink/40 line-through decoration-ink/20"
                            : "bg-white text-ink ring-1 ring-ink/10"
                      }`}
                    >
                      <p className={c.state === "next" ? "font-medium" : ""}>{c.day}</p>
                      <p className={c.state === "next" ? "" : "opacity-60"}>{c.time}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-end">
                  <span className="text-[12px] font-medium text-forest">How it works</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */

export function AppScreens() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] opacity-50">Screens · app</p>
          <h2 className="serif mt-3 text-[2rem] leading-[1.05] sm:text-[2.6rem]">
            The product, <span className="opacity-50">not just the palette.</span>
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm leading-relaxed opacity-55">
          Four surfaces from one system: a split sign-in, the first question, the dashboard and the
          exam page. The exam cover is a strip at the top of the page, never behind the plan.
        </p>
      </div>

      <Frame label="Auth · split" meta="Gradient panel inset in the card · hairline edge">
        <AuthScreen />
      </Frame>

      <Frame label="Onboarding · step 2 of 4" meta="Gradient panel, cream card on it · no shadow">
        <OnboardingScreen />
      </Frame>

      <Frame label="Dashboard · today" meta="Suggestion card carries the only gradient">
        <DashboardScreen />
      </Frame>

      <Frame label="Exam · Geography" meta="Opaque cover strip · flush to the top edge">
        <ExamScreen />
      </Frame>
    </section>
  );
}
