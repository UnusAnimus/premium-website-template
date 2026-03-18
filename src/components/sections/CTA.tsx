import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-indigo-700 px-8 py-16 sm:px-16 sm:py-20 lg:px-24 text-center">
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="absolute -top-24 right-0 -z-10 transform-gpu blur-3xl"
          >
            <div
              className="aspect-[1404/767] w-[87.75rem] bg-gradient-to-r from-indigo-400 to-violet-300 opacity-20"
              style={{
                clipPath:
                  "polygon(73.6% 48.6%, 91.7% 88.5%, 100% 53.9%, 97.4% 18.1%, 92.5% 15.4%, 75.7% 36.3%, 55.3% 52.8%, 46.5% 56.9%, 45% 46.4%, 50.3% 25%, 22.1% 20.4%, 2.1% 57.9%, 2.2% 66.3%, 13.5% 62.2%, 36.8% 52.7%, 41.3% 42.7%, 52.2% 73.7%, 54.7% 79%, 65% 100%, 73.6% 48.6%)",
              }}
            />
          </div>

          <h2 className="mx-auto max-w-2xl text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Ready to grow your business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-200 leading-relaxed">
            Book a free 30-minute strategy call. We&apos;ll diagnose your biggest
            growth opportunity and share a clear path forward—no obligation.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="mailto:hello@pinnacle.co" variant="secondary" size="lg">
              Book a free call
            </Button>
            <Button href="#services" variant="outline" size="lg">
              Explore services
            </Button>
          </div>

          {/* Trust badge */}
          <p className="mt-8 text-sm text-indigo-300">
            ✓ No commitment &nbsp;·&nbsp; ✓ Response within 24h &nbsp;·&nbsp; ✓ Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
