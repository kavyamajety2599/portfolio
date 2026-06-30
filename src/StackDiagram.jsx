const LAYERS = [
  {
    label: "INTERFACE",
    sub: "React · Angular · Tailwind",
    text: "text-teal-700",
    border: "border-teal-300/60",
    glass: "bg-teal-100/40",
    dot: "bg-teal-400",
    glow: false,
  },
  {
    label: "SERVICE",
    sub: "Node.js · Express · Spring Boot",
    text: "text-sky-700",
    border: "border-sky-300/60",
    glass: "bg-sky-100/40",
    dot: "bg-sky-400",
    glow: false,
  },
  {
    label: "PLATFORM",
    sub: "OpenShift · IBM Cloud · Vercel",
    text: "text-emerald-700",
    border: "border-emerald-300/60",
    glass: "bg-emerald-100/40",
    dot: "bg-emerald-400",
    glow: false,
  },
  {
    label: "MODEL",
    sub: "LLM Integration · RAG · Prompt Eng.",
    text: "text-purple-700",
    border: "border-purple-300/60",
    glass: "bg-purple-100/40",
    dot: "bg-purple-400",
    glow: true,
  },
];

export default function StackDiagram({ compact = false }) {
  return (
    <div className={`relative ${compact ? "max-w-sm" : "max-w-md"} w-full`}>
      {/* connecting spine */}
      <div
        className="absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-stone-300/50 via-stone-300/50 to-purple-300/70"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-3">
        {LAYERS.map((layer) => (
          <div key={layer.label} className="relative flex items-stretch gap-4 pl-0">
            <div
              className={`relative z-10 mt-1 h-3 w-3 shrink-0 translate-x-3.5 rounded-full border ${layer.border} ${layer.dot} ${
                layer.glow ? "shadow-[0_0_14px_3px_rgba(192,132,252,0.55)]" : ""
              }`}
              aria-hidden="true"
            />
            <div
              className={`flex-1 rounded-2xl border ${layer.border} ${layer.glass} px-4 py-3 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-transform hover:-translate-y-0.5`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className={`font-mono text-[11px] tracking-[0.18em] ${layer.text}`}>
                  {layer.label}
                </span>
                {layer.glow && (
                  <span className="font-mono text-[10px] tracking-wide text-purple-600/80">
                    threaded through every layer
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-[13px] leading-snug text-stone-600">
                {layer.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}