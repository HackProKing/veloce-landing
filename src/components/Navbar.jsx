export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold tracking-tight text-slate-900">
          Veloce<span className="text-indigo-600">.</span>
        </a>

        <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#services" className="hover:text-slate-900">
            Services
          </a>
          <a href="#contact" className="hover:text-slate-900">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Book a Call
        </a>
      </nav>
    </header>
  );
}