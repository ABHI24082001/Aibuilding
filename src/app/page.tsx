import type { CSSProperties } from "react";

const founders = [
  {
    initials: "MR",
    name: "Maya Rao",
    startup: "HookLens AI",
    streak: "24 day streak",
    mrr: "$1.8K MRR",
    update: "Shipped onboarding notes and found 6 founder testers.",
  },
  {
    initials: "JT",
    name: "Jon Tan",
    startup: "PromptLedger",
    streak: "41 day streak",
    mrr: "$740 MRR",
    update: "Turned weekly reports into investor-ready updates.",
  },
  {
    initials: "AL",
    name: "Anika Lee",
    startup: "DeskPilot",
    streak: "16 day streak",
    mrr: "$3.2K MRR",
    update: "Logged the redesign and crossed first agency customer.",
  },
];

const features = [
  ["Daily Build Logs", "Capture the work while it is still warm: notes, screenshots, hours, mood, and next steps."],
  ["Weekly AI Summaries", "Turn messy daily notes into crisp progress reports for followers, teammates, and investors."],
  ["Revenue Tracking", "Keep MRR, expenses, customers, and growth beside the decisions that created them."],
  ["Milestones", "Pin first user, first revenue, launch day, and every hard-won checkpoint to the journey."],
  ["Founder Profile", "A public page that reads like a living product story, not a static company bio."],
  ["Community Feedback", "Let early believers follow, comment, and nudge the next build session forward."],
];

const journey = ["Idea", "First Commit", "MVP", "First User", "First Revenue", "$1K MRR", "$10K MRR"];

const testimonials = [
  {
    quote: "AIBuildLog made our messy sprint notes feel like a story people wanted to follow.",
    author: "Priya S.",
    role: "Founder, ClipForge",
  },
  {
    quote: "It is the first dashboard that reminds me why the tiny daily wins matter.",
    author: "Noah K.",
    role: "Builder, ModelMint",
  },
  {
    quote: "Our investor update practically wrote itself after two weeks of logs.",
    author: "Elena V.",
    role: "CEO, AgentDesk",
  },
];

const prices = [
  {
    name: "Free",
    price: "$0",
    note: "Best for starting",
    features: ["1 startup", "30 build logs", "Public journal", "Basic milestones"],
  },
  {
    name: "Builder",
    price: "$9",
    note: "Most Popular",
    features: ["Unlimited logs", "AI weekly summary", "Revenue tracking", "Screenshot timeline"],
  },
  {
    name: "Founder",
    price: "$19",
    note: "Growing Fast",
    features: ["Multiple startups", "Advanced milestones", "Audience analytics", "Investor-ready exports"],
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB]/80 bg-[#FAF8F5]/88 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main navigation">
        <a href="#" className="flex items-center gap-3 font-display text-lg font-extrabold tracking-tight text-[#1F2937]">
          <span className="grid h-9 w-9 place-items-center rounded-[0.65rem] border border-[#1F2937]/10 bg-white shadow-sm">
            <span className="h-4 w-4 rounded-sm border-2 border-[#2E6B4E] bg-[#F59E0B]/25" />
          </span>
          AIBuildLog
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-[#4B5563] md:flex">
          <a className="transition hover:text-[#2E6B4E]" href="#features">Features</a>
          <a className="transition hover:text-[#2E6B4E]" href="#journey">Journey</a>
          {/* <a className="transition hover:text-[#2E6B4E]" href="#pricing">Pricing</a> */}
          <a className="transition hover:text-[#2E6B4E]" href="#footer">Newsletter</a>
        </div>
        <a
          href="#pricing"
          className="rounded-full border border-[#1F2937]/10 bg-[#1F2937] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#2E6B4E] focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2 focus:ring-offset-[#FAF8F5]"
        >
          Start logging
        </a>
      </nav>
    </header>
  );
}

function HeroJournal() {
  return (
    <div className="relative mx-auto mt-10 w-full max-w-3xl lg:mt-0">
      <div className="absolute -left-5 top-10 hidden h-14 w-28 -rotate-6 rounded-full bg-[#8B5E34]/12 blur-sm sm:block" />
      <div className="absolute right-2 -top-14 z-10 scale-90 rotate-6 rounded-md border border-[#E5E7EB] bg-[#FDE68A] px-4 py-3 text-sm font-semibold shadow-md animate-peel [--note-rotate:6deg] sm:-right-4 sm:-top-7 sm:scale-100">
        Launch notes
        <span className="block text-xs font-medium text-[#6B7280]">5 users to DM</span>
      </div>
      <div className="relative grid gap-0 rounded-[1.5rem] border border-[#D6D3CB] bg-[#E8DFD2] p-3 shadow-2xl shadow-[#1F2937]/12 md:grid-cols-2">
        <div className="paper-texture paper-lines rounded-t-[1.15rem] border border-[#E5E7EB] bg-white p-6 shadow-inner md:rounded-l-[1.15rem] md:rounded-tr-none">
          <div className="mb-5 flex items-center justify-between border-b border-dashed border-[#D1D5DB] pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#2E6B4E]">Today&apos;s Build Log</span>
            <span className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs text-[#6B7280]">Jun 28</span>
          </div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Shipping the first public journal</h2>
          <ul className="mt-6 space-y-4 text-sm text-[#374151]">
            {["Clean onboarding copy", "Revenue chart sketch", "Founder profile polish"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="grid h-5 w-5 place-items-center rounded border border-[#2E6B4E] bg-[#2E6B4E] text-[11px] text-white">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-xl border border-[#E5E7EB] bg-[#FFF7E6] p-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#92400E]">Revenue note</p>
            <p className="mt-2 text-2xl font-black text-[#1F2937]">$1,045 MRR</p>
            <p className="text-sm text-[#6B7280]">Goal crossed after 25 founder demos.</p>
          </div>
        </div>
        <div className="paper-texture rounded-b-[1.15rem] border border-t-0 border-[#E5E7EB] bg-[#FFFDF8] p-6 md:rounded-r-[1.15rem] md:rounded-bl-none md:border-l-0 md:border-t">
          <div className="absolute left-1/2 top-5 hidden h-[88%] w-px bg-[#D1D5DB] md:block" />
          <div className="mb-7 flex items-start justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6B7280]">Progress timeline</p>
              <p className="mt-2 text-sm text-[#374151]">Idea → MVP → First user → $1K MRR</p>
            </div>
            <div className="h-12 w-12 rounded-full border border-[#D7B98E] bg-[#A16207]/10 shadow-inner">
              <div className="ml-5 mt-2 h-5 w-5 rounded-full border border-[#A16207]/30" />
            </div>
          </div>
          <div className="space-y-5">
            {["First customer", "Public profile", "Weekly summary"].map((milestone, index) => (
              <div key={milestone} className="flex gap-4">
                <span className="mt-1 h-4 w-4 rounded-full border-2 border-[#2E6B4E] bg-white" />
                <div>
                  <p className="font-semibold">{milestone}</p>
                  <p className="text-sm text-[#6B7280]">Pinned win #{index + 1}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 rotate-[-2deg] rounded-xl border border-[#E5E7EB] bg-[#ECFDF3] p-4 shadow-sm animate-peel">
            <p className="text-sm font-bold text-[#2E6B4E]">Next: share the live journal with 100 AI founders.</p>
          </div>
          <div className="absolute bottom-7 right-8 h-10 w-16 rotate-[-18deg] rounded-full border-2 border-[#1F2937]/20 border-l-transparent" />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:pb-28 lg:pt-24">
      <div className="animate-write">
        <p className="mb-5 inline-flex rounded-full border border-[#2E6B4E]/20 bg-white px-4 py-2 text-sm font-semibold text-[#2E6B4E] shadow-sm">
          Build in public, without losing the story.
        </p>
        <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-[#1F2937] sm:text-6xl lg:text-7xl">
          Build Every Day. Remember Every Win.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-[#4B5563]">
          A home for founders who build in public, track progress, and turn daily work into a lasting story.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a className="rounded-full bg-[#2E6B4E] px-7 py-4 text-center font-bold text-white shadow-lg shadow-[#2E6B4E]/18 transition hover:-translate-y-1 hover:bg-[#25583f] focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2" href="#pricing">
            Start Your Build Log
          </a>
          <a className="rounded-full border border-[#1F2937]/12 bg-white px-7 py-4 text-center font-bold text-[#1F2937] shadow-sm transition hover:-translate-y-1 hover:border-[#2E6B4E]/30 hover:text-[#2E6B4E] focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2" href="#proof">
            View Live Journals
          </a>
        </div>
      </div>
      <HeroJournal />
    </section>
  );
}

function SocialProof() {
  return (
    <section id="proof" className="border-y border-[#E5E7EB] bg-[#EFE7D8]/70 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E6B4E]">Pinned to the board</p>
            <h2 className="mt-3 font-display text-4xl font-black tracking-tight">Founders building in plain sight.</h2>
          </div>
          <p className="max-w-md text-[#4B5563]">Printed proof that daily progress compounds into trust, traction, and momentum.</p>
        </div>
        <div className="grid gap-6 rounded-[1.25rem] border border-[#B99767]/40 bg-[#C7A36F]/25 p-5 shadow-inner md:grid-cols-3">
          {founders.map((founder, index) => (
            <article key={founder.startup} className="rotate-[var(--tilt)] border border-[#E5E7EB] bg-white p-4 pb-7 shadow-xl shadow-[#1F2937]/10 transition hover:-translate-y-2 hover:rotate-0" style={{ "--tilt": `${index === 1 ? 1.5 : -1.5}deg` } as CSSProperties}>
              <div className="mx-auto mb-4 h-36 rounded-sm bg-[#FAF8F5] p-4">
                <div className="grid h-full place-items-center rounded-full border border-[#E5E7EB] bg-[#2E6B4E]/10 font-display text-3xl font-black text-[#2E6B4E]">
                  {founder.initials}
                </div>
              </div>
              <h3 className="font-display text-xl font-extrabold">{founder.startup}</h3>
              <p className="text-sm text-[#6B7280]">{founder.name}</p>
              <div className="my-4 flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-[#ECFDF3] px-3 py-1 text-[#2E6B4E]">{founder.streak}</span>
                <span className="rounded-full bg-[#FFF7E6] px-3 py-1 text-[#92400E]">{founder.mrr}</span>
              </div>
              <p className="text-sm leading-6 text-[#374151]">{founder.update}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E6B4E]">Notebook entries</p>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">Everything a founder forgets to celebrate.</h2>
          <p className="mt-6 text-lg leading-8 text-[#4B5563]">
            The product is shaped like a workbench: daily notes, visible progress, proof of traction, and a public record people can follow.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-4 h-[calc(100%-2rem)] w-[3px] rounded-full bg-[#2E6B4E]/25" />
          <div className="space-y-5">
            {features.map(([title, body], index) => (
              <article key={title} className="paper-texture relative ml-12 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="absolute -left-[43px] top-6 grid h-9 w-9 place-items-center rounded-full border-2 border-[#2E6B4E] bg-[#FAF8F5] font-mono text-xs font-bold text-[#2E6B4E]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-extrabold">{title}</h3>
                <p className="mt-2 leading-7 text-[#4B5563]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section className="bg-[#FFFDF8] py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E6B4E]">Founder desk</p>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">The SaaS UI lives inside the workspace.</h2>
        </div>
        <div className="relative min-h-[560px] overflow-hidden rounded-[1.5rem] border border-[#E5E7EB] bg-[#E9DDCB] p-6 shadow-2xl shadow-[#1F2937]/10">
          <div className="absolute left-10 top-10 h-64 w-[36rem] max-w-[85%] rounded-2xl border-8 border-[#1F2937] bg-[#F9FAFB] shadow-xl">
            <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-4 p-5">
              <div className="rounded-xl bg-[#2E6B4E] p-4 text-white">
                <p className="text-xs uppercase tracking-[0.2em] opacity-75">This week</p>
                <p className="mt-8 text-4xl font-black">12 logs</p>
                <p className="mt-2 text-sm opacity-80">+5 users</p>
              </div>
              <div className="space-y-3">
                <div className="h-4 rounded bg-[#E5E7EB]" />
                <div className="h-4 w-10/12 rounded bg-[#E5E7EB]" />
                <div className="mt-7 flex h-28 items-end gap-3">
                  {[45, 72, 54, 88, 64, 96].map((height) => (
                    <span key={height} className="w-full rounded-t bg-[#F59E0B]/75" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 left-16 w-72 rotate-[-4deg] rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6B7280]">Build Log Card</p>
            <h3 className="mt-3 font-display text-2xl font-black">Redesigned public profile</h3>
            <p className="mt-3 text-sm leading-6 text-[#4B5563]">Added founder story, traction notes, and a cleaner milestone rail.</p>
          </div>
          <div className="absolute right-10 top-12 w-56 rotate-3 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xl">
            <p className="text-sm font-bold">June Calendar</p>
            <div className="mt-4 grid grid-cols-7 gap-2">
              {Array.from({ length: 28 }).map((_, index) => (
                <span key={index} className={`h-5 rounded-sm ${index % 4 === 0 ? "bg-[#2E6B4E]" : "bg-[#E5E7EB]"}`} />
              ))}
            </div>
          </div>
          <div className="absolute bottom-14 right-24 h-44 w-24 rounded-[1.4rem] border-4 border-[#1F2937] bg-[#FAF8F5] p-3 shadow-xl">
            <div className="h-full rounded-xl bg-white p-2">
              <div className="h-3 w-10 rounded bg-[#E5E7EB]" />
              <div className="mt-4 h-16 rounded bg-[#ECFDF3]" />
              <div className="mt-3 h-3 rounded bg-[#E5E7EB]" />
            </div>
          </div>
          <div className="absolute right-64 top-80 rotate-[-8deg] rounded-md bg-[#FDE68A] px-5 py-4 text-sm font-bold shadow-lg">DM 20 founders</div>
          <div className="absolute bottom-8 right-8 h-28 w-28 rounded-full border-[12px] border-[#FFFFFF] bg-[#8B5E34]/20 shadow-lg" />
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E6B4E]">Milestone path</p>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tight">From idea scribble to revenue story.</h2>
        </div>
        <p className="max-w-md text-[#4B5563]">Every stage gets a place on the page, connected by the line of work that made it real.</p>
      </div>
      <div className="overflow-x-auto pb-4">
        <div className="relative flex min-w-[920px] items-center justify-between gap-6 rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
          <div className="absolute left-16 right-16 top-1/2 h-1 rounded-full bg-[#2E6B4E]/25 draw-line" />
          {journey.map((step, index) => (
            <div key={step} className="relative z-10 flex w-28 flex-col items-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-[#2E6B4E] bg-[#FAF8F5] font-mono text-sm font-black text-[#2E6B4E] shadow-sm">
                {index + 1}
              </span>
              <p className="mt-4 text-sm font-bold">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-[#F4EFE6] py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E6B4E]"> Founders Taped notes</p>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tight">What founders write after the week finally makes sense.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <figure key={item.author} className="relative rotate-[var(--tilt)] rounded-sm border border-[#E5E7EB] bg-white p-7 shadow-xl shadow-[#1F2937]/8" style={{ "--tilt": `${index === 1 ? -1 : 1.5}deg` } as CSSProperties}>
              <span className="absolute left-1/2 top-0 h-7 w-24 -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] bg-[#FDE68A]/80" />
              <blockquote className="font-display text-2xl font-extrabold leading-snug">“{item.quote}”</blockquote>
              <figcaption className="mt-8 text-sm text-[#6B7280]">
                <span className="block font-bold text-[#1F2937]">{item.author}</span>
                {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="mb-12 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E6B4E]">Notebook pages</p>
        <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">Simple plans for the pace you build.</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {prices.map((plan, index) => (
          <article key={plan.name} className="paper-texture relative rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-lg transition hover:-translate-y-2">
            <span className="absolute right-6 top-5 rounded-md bg-[#FDE68A] px-3 py-2 text-xs font-black text-[#92400E] shadow-sm" style={{ rotate: index === 1 ? "3deg" : "-3deg" }}>
              {plan.note}
            </span>
            <h3 className="font-display text-2xl font-black">{plan.name}</h3>
            <p className="mt-6 font-display text-5xl font-black">{plan.price}<span className="text-base font-semibold text-[#6B7280]">/mo</span></p>
            <ul className="mt-8 space-y-4 text-[#374151]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span className="mt-1 h-4 w-4 rounded-sm border border-[#2E6B4E] bg-[#ECFDF3]" />
                  {feature}
                </li>
              ))}
            </ul>
            <a className={`mt-9 block rounded-full px-5 py-3 text-center font-bold transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2 ${index === 1 ? "bg-[#2E6B4E] text-white" : "border border-[#1F2937]/10 bg-[#FAF8F5] text-[#1F2937]"}`} href="#">
              Choose {plan.name}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="paper-texture border-t border-[#E5E7EB] bg-[#FFFDF8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.2fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-black">AIBuildLog</h2>
          <p className="mt-4 max-w-xs text-[#4B5563]">Build in public with a journal that remembers the details.</p>
        </div>
        <form className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <label className="text-sm font-bold" htmlFor="email">Founder newsletter</label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input id="email" type="email" placeholder="you@startup.com" className="min-h-12 flex-1 rounded-full border border-[#E5E7EB] px-4 outline-none transition focus:border-[#2E6B4E] focus:ring-2 focus:ring-[#2E6B4E]/20" />
            <button type="submit" className="rounded-full bg-[#1F2937] px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2E6B4E]">Join</button>
          </div>
        </form>
        <div className="lg:text-right">
          <div className="flex gap-5 font-bold text-[#4B5563] lg:justify-end">
            <a className="hover:text-[#2E6B4E]" href="#">GitHub</a>
            <a className="hover:text-[#2E6B4E]" href="#">Twitter</a>
            <a className="hover:text-[#2E6B4E]" href="#">Product Hunt</a>
          </div>
          <p className="mt-8 rotate-[-2deg] font-display text-2xl font-black text-[#2E6B4E]">See you tomorrow. Keep building.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="paper-field min-h-screen overflow-hidden text-[#1F2937]">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Showcase />
        <Journey />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
