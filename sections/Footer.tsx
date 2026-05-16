export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070a14] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold uppercase tracking-[0.3em] text-brand">Reducate</p>
          <p className="mt-3 max-w-md text-sm text-slate-400">AI-powered learning programs built to help you grow with confidence and clarity.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-slate-400">
          <a href="#" className="transition hover:text-white">Privacy</a>
          <a href="#" className="transition hover:text-white">Terms</a>
          <a href="#" className="transition hover:text-white">Contact</a>
        </div>
      </div>
      <div className="mt-10 text-center text-sm text-slate-500">© 2026 Reducate. All rights reserved.</div>
    </footer>
  )
}
