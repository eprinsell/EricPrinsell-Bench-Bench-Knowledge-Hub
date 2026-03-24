export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <div className="text-2xl font-bold tracking-tighter text-primary mb-2">BENCH</div>
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Bench Bookkeeping & Tax Knowledge Hub. All rights reserved.
          </p>
        </div>
        
        <div className="text-white/40 text-xs max-w-md">
          <p className="mb-1">Last updated: March 2026</p>
          <p>Primary Sources: AICPA, Wolters Kluwer/CCH, FinCEN, IRS, PwC, KPMG, SCORE</p>
        </div>
      </div>
    </footer>
  );
}
