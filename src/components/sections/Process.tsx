import SectionLabel from "@/components/ui/SectionLabel";

const steps = [
  {
    number: "01",
    title: "Discovery call",
    description:
      "We start with a 30-minute strategy call to understand your goals, audience, and current challenges. No fluff—just focused questions that shape a clear direction.",
  },
  {
    number: "02",
    title: "Strategy & proposal",
    description:
      "Within 48 hours we deliver a tailored proposal with scope, timeline, and investment. You get a transparent plan before any commitment is made.",
  },
  {
    number: "03",
    title: "Design & build",
    description:
      "Our team executes in focused two-week sprints. You receive regular updates, Loom walkthroughs, and direct access to your project lead throughout.",
  },
  {
    number: "04",
    title: "Review & refine",
    description:
      "Two dedicated revision rounds ensure the deliverable matches your vision exactly. We iterate until you're genuinely proud of the result.",
  },
  {
    number: "05",
    title: "Launch & optimize",
    description:
      "We handle deployment and post-launch monitoring for 30 days, then share a data-backed optimization roadmap to keep results compounding.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            A clear path from idea to results
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Our proven five-step process removes the guesswork and keeps
            projects on time, on budget, and on brand.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 relative">
          {/* Vertical line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[3.25rem] top-6 bottom-6 w-px bg-indigo-100"
          />

          <div className="space-y-10">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex gap-8 items-start group">
                {/* Number */}
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div
                    className={`relative z-10 flex items-center justify-center w-14 h-14 rounded-2xl border-2 font-bold text-sm transition-all duration-300 ${
                      idx === 0
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "bg-white border-indigo-100 text-indigo-400 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white"
                    }`}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-3 pb-2">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-slate-500 leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
