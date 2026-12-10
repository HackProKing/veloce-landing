export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
        Web Design & Development Agency
      </span>

      <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
        Websites built to turn visitors into paying clients.
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 md:text-lg">
        We design fast, responsive web experiences tailored for modern startups and local businesses.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
        <a
          href="#contact"
          className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Start Your Project
        </a>
        <a
          href="#services"
          className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          View Services
        </a>
      </div>
    </section>
  );
}