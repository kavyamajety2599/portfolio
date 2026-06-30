import StackDiagram from "./StackDiagram";

const NAV = [
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

const EXPERIENCE = [
  {
    org: "IBM",
    role: "Software Engineer, Full-Time",
    time: "2021 — 2024",
    body:
      "Shipped full-stack features end to end across Node.js services and Angular front ends, deployed and operated on OpenShift and IBM Cloud. Worked across Red Hat-based infrastructure, owning everything from API design to production rollout.",
  },
  {
    org: "IBM",
    role: "Software Engineering Intern",
    time: "Jan 2021 — August 2021",
    body:
      "Built and maintained internal tooling and customer-facing features using Spring Boot, Express, and Laravel PHP. Converted into a full-time offer after multiple internship cycles spanning back end, front end, and cloud-platform work.",
  },
  {
    org: "EPAM Systems",
    role: "Engineering Mentee",
    time: "Jan — Jun 2020",
    body:
      "Paired with senior engineers on production codebases early in undergrad, focused on code review discipline and professional software practices.",
  },
];

const EDUCATION = [
  {
    org: "Georgia Institute of Technology",
    degree: "M.S. in Computer Science",
    time: "Jan 2025 — Aug 2026",
    detail: "4.0 GPA",
  },
  {
    org: "BVRIT, Hyderabad",
    degree: "B.Tech. in Computer Science & Engineering",
    time: "2017 — 2021",
    detail: "",
  },
];

const FEATURED_PROJECTS = [
  {
    name: "PulseFlow",
    time: "2026",
    stack: "React · Vite · Vercel",
    accent: "mint",
    body:
      "A real-time dashboard built and deployed on Vercel. Focused on a fast Vite build pipeline and a clean component architecture for live data views.",
  },
  {
    name: "Misinformation Propagation on X",
    time: "2026",
    stack: "GPT-4.1 · Stance Classification · Social Computing",
    accent: "purple",
    body:
      "Research project analyzing how misinformation spreads on Twitter/X, using GPT-4.1 to classify stance across large sets of posts and visualize propagation patterns. Built with a four-person team for Georgia Tech's Social Computing course.",
  },
];

const OTHER_PROJECTS = [
  {
    name: "NIH Grant Termination Prediction",
    stack: "Python · scikit-learn · React · Recharts",
    accent: "blue",
    body:
      "Predictive model exploring patterns behind NIH grant terminations, paired with an interactive Recharts front end for exploring results.",
  },
  {
    name: "EdTech Foundations Design Portfolio",
    stack: "Product / UX Engineering",
    accent: "pink",
    body:
      "Two product concepts — a cultural-competency badging feature for CareerVillage and a micro-learning app, DebugSprint — designed end to end from research through prototype.",
    link: "https://kavya-portfolio-phi.vercel.app/#individual",
  },
];

const LANGUAGES = ["Python", "JavaScript", "TypeScript", "Java", "C++", "C"];

const STACK_GROUPS = [
  {
    label: "Interface",
    accent: "teal",
    items: ["React", "Angular", "Vite", "Tailwind CSS", "Recharts"],
  },
  {
    label: "Service",
    accent: "blue",
    items: ["Node.js", "Express", "Spring Boot", "Laravel (PHP)"],
  },
  {
    label: "Platform",
    accent: "mint",
    items: ["OpenShift", "IBM Cloud", "Red Hat", "Vercel", "Git"],
  },
  {
    label: "Model",
    accent: "purple",
    items: [
      "LLM Integration",
      "RAG Pipelines",
      "Prompt Engineering",
      "Vercel AI SDK",
      "HuggingFace",
      "scikit-learn",
    ],
  },
];

// Glassy pastel accents. Each token pairs a translucent tinted glass card
// with a saturated text/border color so it stays legible over the blob
// background instead of going chalky.
const ACCENT = {
  teal: {
    text: "text-teal-700",
    border: "border-teal-300/60",
    glass: "bg-teal-100/40",
    chip: "bg-teal-100/70 text-teal-800 border-teal-300/60",
    dot: "bg-teal-400",
  },
  mint: {
    text: "text-emerald-700",
    border: "border-emerald-300/60",
    glass: "bg-emerald-100/40",
    chip: "bg-emerald-100/70 text-emerald-800 border-emerald-300/60",
    dot: "bg-emerald-400",
  },
  blue: {
    text: "text-sky-700",
    border: "border-sky-300/60",
    glass: "bg-sky-100/40",
    chip: "bg-sky-100/70 text-sky-800 border-sky-300/60",
    dot: "bg-sky-400",
  },
  pink: {
    text: "text-pink-700",
    border: "border-pink-300/60",
    glass: "bg-pink-100/40",
    chip: "bg-pink-100/70 text-pink-800 border-pink-300/60",
    dot: "bg-pink-400",
  },
  purple: {
    text: "text-purple-700",
    border: "border-purple-300/60",
    glass: "bg-purple-100/40",
    chip: "bg-purple-100/70 text-purple-800 border-purple-300/60",
    dot: "bg-purple-400",
  },
  yellow: {
    text: "text-amber-700",
    border: "border-amber-300/60",
    glass: "bg-amber-100/40",
    chip: "bg-amber-100/70 text-amber-800 border-amber-300/60",
    dot: "bg-amber-400",
  },
};

function GlassCard({ accent = "teal", className = "", children }) {
  const a = ACCENT[accent];
  return (
    <div
      className={`rounded-2xl border ${a.border} ${a.glass} backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ kicker, title, accent = "teal" }) {
  const a = ACCENT[accent];
  return (
    <div className="mb-10 flex items-center gap-3">
      <span className={`h-2 w-2 rounded-full ${a.dot}`} />
      <div>
        <span className={`font-mono text-[11px] tracking-[0.2em] ${a.text}`}>
          {kicker}
        </span>
        <h2 className="mt-1 font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
          {title}
        </h2>
      </div>
    </div>
  );
}

// Ambient pastel blobs sitting fixed behind the whole page. Pure decoration,
// kept out of the document flow with aria-hidden.
function BackgroundBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-pink-200/50 blur-[110px]" />
      <div className="absolute -right-24 top-10 h-[26rem] w-[26rem] rounded-full bg-sky-200/50 blur-[110px]" />
      <div className="absolute left-1/4 top-[40rem] h-[24rem] w-[24rem] rounded-full bg-purple-200/45 blur-[110px]" />
      <div className="absolute right-1/4 top-[70rem] h-[26rem] w-[26rem] rounded-full bg-emerald-200/45 blur-[110px]" />
      <div className="absolute -left-20 top-[100rem] h-[24rem] w-[24rem] rounded-full bg-amber-200/40 blur-[110px]" />
      <div className="absolute right-0 top-[130rem] h-[26rem] w-[26rem] rounded-full bg-teal-200/45 blur-[110px]" />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#FAF8F6] font-body text-stone-800">
      <BackgroundBlobs />

      <header className="sticky top-0 z-50 border-b border-white/40 bg-white/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            className="focus-ring font-display text-sm font-semibold tracking-wide text-stone-900"
          >
            KAVYA MAJETY
          </a>
          <nav className="hidden gap-7 sm:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="focus-ring font-mono text-[12px] tracking-wide text-stone-500 transition-colors hover:text-teal-700"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="mailto:kmajety3@gatech.edu"
              className="focus-ring rounded-full border border-teal-300/60 bg-teal-100/50 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-teal-700 backdrop-blur-md transition-colors hover:bg-teal-400 hover:text-white"
            >
              Say hi
            </a>
            <a
              href="https://www.linkedin.com/in/kavya-majety/"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-full border border-sky-300/60 bg-sky-100/50 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-sky-700 backdrop-blur-md transition-colors hover:bg-sky-400 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/kavyamajety2599"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-full border border-purple-300/60 bg-purple-100/50 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-purple-700 backdrop-blur-md transition-colors hover:bg-purple-400 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="/resume.pdf"
              download
              className="focus-ring rounded-full border border-amber-300/60 bg-amber-100/50 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-amber-700 backdrop-blur-md transition-colors hover:bg-amber-400 hover:text-white"
            >
              Resume
            </a>
          </div>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-[12px] tracking-[0.2em] text-pink-600">
              FULL-STACK ENGINEER
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-stone-900 sm:text-5xl">
              I build full-stack products!
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-stone-600">
              Software engineer with 3+ years shipping production systems at
              IBM. Completing an M.S. in Computer Science at Georgia Tech. I
              build full-stack web applications — from the front end through
              the backend and cloud deployment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="focus-ring rounded-full bg-gradient-to-r from-teal-400 to-sky-400 px-5 py-2.5 font-mono text-[12px] font-medium tracking-wide text-white shadow-[0_8px_24px_rgba(56,189,210,0.35)] transition-transform hover:scale-[1.03]"
              >
                View projects
              </a>
              <a
                href="../Kavya Majety – SWE Intern.pdf"
                download
                className="focus-ring rounded-full border border-amber-300/60 bg-amber-100/50 px-5 py-2.5 font-mono text-[12px] tracking-wide text-amber-700 backdrop-blur-md transition-colors hover:bg-amber-400 hover:text-white"
              >
                Download resume
              </a>
              <a
                href="https://www.linkedin.com/in/kavya-majety/"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-full border border-sky-300/60 bg-sky-100/50 px-5 py-2.5 font-mono text-[12px] tracking-wide text-sky-700 backdrop-blur-md transition-colors hover:bg-sky-400 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/kavyamajety2599"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-full border border-purple-300/60 bg-purple-100/50 px-5 py-2.5 font-mono text-[12px] tracking-wide text-purple-700 backdrop-blur-md transition-colors hover:bg-purple-400 hover:text-white"
              >
                GitHub
              </a>
              <a
                href="#contact"
                className="focus-ring rounded-full border border-pink-300/60 bg-pink-100/50 px-5 py-2.5 font-mono text-[12px] tracking-wide text-pink-700 backdrop-blur-md transition-colors hover:bg-pink-400 hover:text-white"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <StackDiagram />
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading kicker="WHERE I'VE WORKED" title="Experience" accent="blue" />
        <div className="space-y-5">
          {EXPERIENCE.map((e) => (
            <GlassCard key={e.role} accent="blue" className="grid gap-2 p-6 sm:grid-cols-[200px_1fr]">
              <div>
                <p className="font-display text-base font-semibold text-stone-900">
                  {e.org}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-wide text-stone-500">
                  {e.time}
                </p>
              </div>
              <div>
                <p className="text-[15px] font-medium text-sky-700">{e.role}</p>
                <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-stone-600">
                  {e.body}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="education" className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading kicker="WHERE I'VE STUDIED" title="Education" accent="mint" />
        <div className="grid gap-6 sm:grid-cols-2">
          {EDUCATION.map((ed) => (
            <GlassCard key={ed.org} accent="mint" className="p-6">
              <p className="font-display text-lg font-semibold text-stone-900">
                {ed.org}
              </p>
              <p className="mt-1 text-[14px] text-emerald-700">{ed.degree}</p>
              <p className="mt-3 font-mono text-[11px] tracking-wide text-stone-500">
                {ed.time}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-stone-600">
                {ed.detail}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading kicker="WHAT I'VE BUILT" title="Projects" accent="purple" />
        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((p) => (
            <GlassCard key={p.name} accent={p.accent} className="p-6">
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[10px] tracking-[0.18em] ${ACCENT[p.accent].text}`}>
                  FEATURED
                </span>
                <span className="font-mono text-[11px] text-stone-500">{p.time}</span>
              </div>
              <p className="mt-3 font-display text-lg font-semibold text-stone-900">
                {p.name}
              </p>
              <p className={`mt-1 font-mono text-[12px] ${ACCENT[p.accent].text}`}>
                {p.stack}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-stone-600">
                {p.body}
              </p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {OTHER_PROJECTS.map((p) => {
            const a = ACCENT[p.accent];
            const inner = (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-stone-500">
                    PROJECT
                  </span>
                  {p.link && (
                    <span className={`font-mono text-[10px] tracking-wide ${a.text}`}>
                      View ↗
                    </span>
                  )}
                </div>
                <p className="mt-3 font-display text-base font-semibold text-stone-900">
                  {p.name}
                </p>
                <p className={`mt-1 font-mono text-[12px] ${a.text}`}>{p.stack}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-stone-600">
                  {p.body}
                </p>
              </>
            );
            return p.link ? (
              <a
                key={p.name}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`focus-ring block rounded-2xl border ${a.border} ${a.glass} p-6 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-transform hover:-translate-y-0.5`}
              >
                {inner}
              </a>
            ) : (
              <GlassCard key={p.name} accent={p.accent} className="p-6">
                {inner}
              </GlassCard>
            );
          })}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading kicker="HOW IT FITS TOGETHER" title="The Stack" accent="yellow" />
        <div className="mb-8">
          <p className="font-mono text-[11px] tracking-[0.18em] text-stone-500">
            LANGUAGES
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LANGUAGES.map((lang, i) => {
              const accents = ["teal", "blue", "pink", "purple", "mint", "yellow"];
              const a = ACCENT[accents[i % accents.length]];
              return (
                <span
                  key={lang}
                  className={`rounded-full border px-3 py-1 font-mono text-[12px] backdrop-blur-md ${a.chip}`}
                >
                  {lang}
                </span>
              );
            })}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_GROUPS.map((g) => (
            <GlassCard key={g.label} accent={g.accent} className="p-5">
              <p className={`font-mono text-[11px] tracking-[0.18em] ${ACCENT[g.accent].text}`}>
                {g.label.toUpperCase()}
              </p>
              <ul className="mt-3 space-y-1.5">
                {g.items.map((item) => (
                  <li key={item} className="text-[13px] text-stone-600">
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <GlassCard accent="teal" className="px-8 py-14 text-center">
          <p className="font-mono text-[11px] tracking-[0.2em] text-teal-700">
            LET'S TALK
          </p>
          <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Open to full-stack and AI/ML engineering roles.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:kmajety3@gatech.edu"
              className="focus-ring rounded-full bg-gradient-to-r from-teal-400 to-sky-400 px-6 py-3 font-mono text-[12px] font-medium tracking-wide text-white shadow-[0_8px_24px_rgba(56,189,210,0.35)] transition-transform hover:scale-[1.03]"
            >
              kmajety3@gatech.edu
            </a>
            <a
              href="https://www.linkedin.com/in/kavya-majety/"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-full border border-sky-300/60 bg-sky-100/50 px-6 py-3 font-mono text-[12px] tracking-wide text-sky-700 backdrop-blur-md transition-colors hover:bg-sky-400 hover:text-white"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/kavyamajety2599"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-full border border-purple-300/60 bg-purple-100/50 px-6 py-3 font-mono text-[12px] tracking-wide text-purple-700 backdrop-blur-md transition-colors hover:bg-purple-400 hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href="/resume.pdf"
              download
              className="focus-ring rounded-full border border-amber-300/60 bg-amber-100/50 px-6 py-3 font-mono text-[12px] tracking-wide text-amber-700 backdrop-blur-md transition-colors hover:bg-amber-400 hover:text-white"
            >
              Download resume
            </a>
          </div>
        </GlassCard>
        <footer className="mt-10 flex flex-col items-center justify-between gap-2 text-center font-mono text-[11px] text-stone-500 sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} Kavya Majety</span>
          <span>Built with React · Vite · Tailwind — hosted on Vercel</span>
        </footer>
      </section>
    </div>
  );
}