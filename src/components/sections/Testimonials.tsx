import SectionLabel from "@/components/ui/SectionLabel";

const testimonials = [
  {
    quote:
      "Pinnacle completely transformed our online presence. Within 90 days of launch, our inbound leads doubled and our cost-per-acquisition dropped by 40%. Best investment we've made this year.",
    name: "Sarah Chen",
    title: "CEO, Lightwave SaaS",
    initials: "SC",
    color: "bg-violet-100 text-violet-700",
  },
  {
    quote:
      "I've worked with a lot of agencies over 15 years—Pinnacle is genuinely different. They ask the right questions, execute without hand-holding, and deliver results that hold up over time.",
    name: "Marcus Webb",
    title: "Founder, Webb Consulting Group",
    initials: "MW",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    quote:
      "The new website isn't just beautiful—it's a sales machine. Our conversion rate jumped from 1.8% to 4.6% in the first month. The team's attention to copy and UX made all the difference.",
    name: "Priya Nair",
    title: "CMO, Elevate Health",
    initials: "PN",
    color: "bg-sky-100 text-sky-700",
  },
  {
    quote:
      "Responsive, professional, and genuinely invested in our success. The discovery process alone was worth the engagement—we finally have a clear digital strategy instead of a collection of one-off tactics.",
    name: "James Okafor",
    title: "Director of Growth, NovaTech",
    initials: "JO",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    quote:
      "We launched in 6 weeks, which I didn't think was possible. The sprint-based approach kept everyone accountable and the daily Loom updates meant we were never left wondering what was happening.",
    name: "Amelia Torres",
    title: "Co-founder, Forma Studio",
    initials: "AT",
    color: "bg-rose-100 text-rose-700",
  },
  {
    quote:
      "The analytics dashboard they built for us is incredible. We now make every marketing decision based on real data instead of gut feeling. Revenue is up 65% year-on-year.",
    name: "David Kim",
    title: "VP Marketing, PeakFlow",
    initials: "DK",
    color: "bg-amber-100 text-amber-700",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel>Client stories</SectionLabel>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Trusted by ambitious teams
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Don&apos;t take our word for it—here&apos;s what our clients say
            about working with us.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300"
            >
              <StarRating />
              <blockquote className="mt-4 flex-1 text-slate-600 leading-relaxed text-sm">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm ${t.color}`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
