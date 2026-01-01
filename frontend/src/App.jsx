const navItems = ["Work", "Services", "Studio", "Contact"];

const metrics = [
  { label: "Client retention", value: "94%" },
  { label: "Launch cycles", value: "3 weeks" },
  { label: "Avg. lift", value: "2.6x" },
];

const logos = ["Northwind", "Signalframe", "Marble", "Tideway", "Highmoor"];

const features = [
  {
    title: "Signal-rich dashboards",
    description:
      "See the full story with layered insights, adaptive filters, and executive-ready exports.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M4 18h4v-7H4v7Zm6 0h4V6h-4v12Zm6 0h4v-4h-4v4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Narrative-ready strategy",
    description:
      "Translate data into decision-making with structured workshops and guided positioning.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M5 7h9m-9 5h14M5 17h9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Launch-ready systems",
    description:
      "Ship polished assets with modular design systems and production-grade libraries.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M12 4 5 7.5v9L12 20l7-3.5v-9L12 4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Partner-grade delivery",
    description:
      "Align internal teams with weekly checkpoints and a steady stream of outcomes.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M16 11a4 4 0 1 0-8 0v4a4 4 0 1 0 8 0v-4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 3v4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Discover",
    description:
      "Rapid immersion and stakeholder interviews uncover the leverage points.",
  },
  {
    title: "Define",
    description:
      "We map narratives, metrics, and product edges into a unified playbook.",
  },
  {
    title: "Deliver",
    description:
      "A flexible system launches with assets, motion, and a clear roadmap.",
  },
];

const testimonials = [
  {
    quote:
      "Atlas Ridge made our platform feel confident, current, and measurable in just a few weeks.",
    name: "Nadia Kim",
    role: "Head of Product, Signalframe",
  },
  {
    quote:
      "Every touchpoint now tells one story. The lift in adoption came faster than we expected.",
    name: "Luis Romero",
    role: "Growth Lead, Northwind",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-20 bg-loom" />
        <div className="absolute inset-0 -z-10 opacity-40 bg-grid" />
        <div className="absolute -top-28 -left-10 h-56 w-56 rounded-full bg-teal-500/20 blur-3xl motion-safe:animate-float" />
        <div className="absolute right-8 top-20 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl motion-safe:animate-float" />

        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3 font-semibold tracking-tight">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--ink)] text-sm text-white">
              AR
            </div>
            <span className="text-lg">Atlas Ridge Studio</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-[color:var(--muted)] md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                className="transition hover:text-[color:var(--ink)]"
                href="#"
              >
                {item}
              </a>
            ))}
          </nav>
          <button className="rounded-full bg-[color:var(--ink)] px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow">
            Book a demo
          </button>
        </header>

        <main className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-10 md:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)] shadow-soft motion-safe:animate-fade-up"
              style={{ animationDelay: "60ms" }}
            >
              Studio for modern teams
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
            </div>
            <div className="space-y-6">
              <h1
                className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl motion-safe:animate-fade-up"
                style={{ animationDelay: "120ms" }}
              >
                Design a product story that feels{" "}
                <span className="text-gradient">focused</span> and{" "}
                <span className="text-gradient">undeniable</span>.
              </h1>
              <p
                className="text-lg text-[color:var(--muted)] md:text-xl motion-safe:animate-fade-up"
                style={{ animationDelay: "180ms" }}
              >
                We build sleek digital experiences, from positioning to launch,
                with a system that keeps teams moving and metrics trending up.
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-4 motion-safe:animate-fade-up"
              style={{ animationDelay: "240ms" }}
            >
              <button className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow">
                Start a project
                <span className="text-lg transition group-hover:translate-x-1">
                  -&gt;
                </span>
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/70 px-6 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:-translate-y-0.5 hover:border-slate-400/70">
                View case studies
              </button>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-[color:var(--muted)]">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 shadow-soft motion-safe:animate-fade-up"
                  style={{ animationDelay: "300ms" }}
                >
                  <p className="text-xl font-semibold text-[color:var(--ink)]">
                    {metric.value}
                  </p>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 left-0 h-20 w-20 rounded-full border border-dashed border-slate-300/70" />
            <div className="absolute -bottom-12 right-6 h-24 w-24 rounded-full border border-dashed border-slate-300/70" />
            <div className="rounded-[32px] border border-slate-200/70 bg-white/80 p-8 shadow-soft backdrop-blur motion-safe:animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[color:var(--muted)]">
                    Weekly pulse
                  </p>
                  <p className="text-2xl font-semibold">Revenue velocity</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-[color:var(--accent)]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                    <path
                      d="m4 14 5-5 4 4 7-7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="mt-6 h-36 rounded-2xl bg-gradient-to-br from-[color:var(--paper-strong)] to-white p-4">
                <div className="h-full rounded-xl border border-white/70 bg-white/70 p-4">
                  <div className="flex h-full items-end gap-3">
                    {[40, 65, 45, 80, 60, 95].map((height, index) => (
                      <div
                        key={height}
                        className="flex-1 rounded-full bg-teal-600/70"
                        style={{
                          height: `${height}%`,
                          opacity: 0.4 + index * 0.08,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3">
                <div>
                  <p className="text-sm text-[color:var(--muted)]">
                    Active experiments
                  </p>
                  <p className="text-lg font-semibold">12 running</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-orange-400/20 motion-safe:animate-pulse-soft" />
              </div>
            </div>
          </div>
        </main>
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-slate-200/70 bg-white/70 px-6 py-5 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[color:var(--muted)]">
            Trusted by
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-[color:var(--muted)]">
            {logos.map((logo) => (
              <span key={logo} className="transition hover:text-[color:var(--ink)]">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
            What we craft
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            A composed experience that keeps teams aligned and launches crisp.
          </h2>
          <p className="text-[color:var(--muted)]">
            Every engagement blends strategy, visual systems, and growth-ready
            assets. We focus on momentum without sacrificing craft.
          </p>
          <div className="rounded-3xl border border-slate-200/70 bg-[color:var(--paper-strong)] p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Core output
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[color:var(--ink)]">
              <li>Strategic narrative and positioning</li>
              <li>Responsive design system foundations</li>
              <li>Motion studies and interaction passes</li>
              <li>Launch kit, brand book, and sprint plan</li>
            </ul>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow motion-safe:animate-fade-up"
              style={{ animationDelay: `${120 + index * 90}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-[color:var(--accent)]">
                {feature.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-[color:var(--muted)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 rounded-[36px] border border-slate-200/70 bg-white/80 p-10 shadow-soft md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
              How we move
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Calm process, decisive execution.
            </h2>
            <p className="text-[color:var(--muted)]">
              We keep teams focused with short cycles, clear checkpoints, and a
              production-ready handoff that scales.
            </p>
          </div>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-2xl border border-slate-200/70 bg-white/70 p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--ink)] text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-base font-semibold">{step.title}</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-soft motion-safe:animate-fade-up"
              style={{ animationDelay: `${100 + index * 120}ms` }}
            >
              <p className="text-lg leading-relaxed">"{item.quote}"</p>
              <div className="mt-6">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-sm text-[color:var(--muted)]">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[32px] border border-slate-200/70 bg-[color:var(--ink)] px-10 py-14 text-white shadow-soft">
          <div className="absolute inset-0 opacity-40">
            <div className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-orange-400/40 blur-2xl motion-safe:animate-pulse-soft" />
            <div className="absolute right-6 top-6 h-32 w-32 rounded-full bg-teal-500/40 blur-2xl motion-safe:animate-pulse-soft" />
          </div>
          <div className="relative z-10 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
                Ready to launch
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Build a story your market remembers.
              </h2>
              <p className="mt-4 text-white/70">
                Tell us where you are headed. We will map the strategy, craft
                the experience, and deliver the system.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:-translate-y-0.5">
                Schedule a kickoff
              </button>
              <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
                Download overview
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/70 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold">Atlas Ridge Studio</p>
            <p className="text-sm text-[color:var(--muted)]">
              Strategy, design, and systems for modern teams.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[color:var(--muted)]">
            <a className="transition hover:text-[color:var(--ink)]" href="#">
              LinkedIn
            </a>
            <a className="transition hover:text-[color:var(--ink)]" href="#">
              Behance
            </a>
            <a className="transition hover:text-[color:var(--ink)]" href="#">
              Dribbble
            </a>
            <a className="transition hover:text-[color:var(--ink)]" href="#">
              hello@atlasridge.studio
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
