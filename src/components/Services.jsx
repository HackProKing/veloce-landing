const SERVICES = [
  {
    title: "UI/UX Design",
    desc: "Clean, conversion-focused Figma wireframes and responsive design systems.",
  },
  {
    title: "Frontend Engineering",
    desc: "Fast React and Tailwind interfaces optimized for Core Web Vitals and SEO.",
  },
  {
    title: "CMS Integration",
    desc: "Easy-to-edit content dashboards so your team can update copy anytime.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          What We Do
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}