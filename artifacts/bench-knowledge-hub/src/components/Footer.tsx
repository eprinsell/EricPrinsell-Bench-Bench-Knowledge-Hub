export function Footer() {
  return (
    <footer className="bg-muted border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <img
            src={`${import.meta.env.BASE_URL}images/bench-logo.png`}
            alt="Bench"
            className="h-7 w-auto object-contain mb-2 mx-auto md:mx-0"
          />
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Bench Bookkeeping & Tax Knowledge Hub. All rights reserved.
          </p>
        </div>
        
        <div className="text-muted-foreground text-xs max-w-md">
          <p className="mb-1">Last updated: March 2026</p>
          <p>Primary Sources: AICPA, Wolters Kluwer/CCH, FinCEN, IRS, PwC, KPMG, SCORE</p>
        </div>
      </div>
    </footer>
  );
}
