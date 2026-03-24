import { useState } from "react";
import { cn } from "@/lib/utils";

interface Deadline {
  form: string;
  date: string;
  extensionDate?: string;
  description: string;
  resources: { label: string; url: string }[];
}

interface EntityType {
  label: string;
  filing: string;
  deadlines: Deadline[];
}

const ENTITY_TYPES: EntityType[] = [
  {
    label: "1099",
    filing: "1099-NEC / 1099-MISC",
    deadlines: [
      {
        form: "1099-NEC",
        date: "February 2, 2026",
        description:
          "If your business hired a contractor and paid them over $600 in the last year, you are responsible for issuing them a 1099-NEC. The deadline is February 2, 2026 whether filing electronically or by paper.",
        resources: [
          { label: "What is a 1099 Form and How Do I Fill it Out?", url: "https://www.bench.co/blog/tax-tips/1099-form" },
          { label: "1099-NEC vs. 1099-MISC: Differences, Deadlines, and How-Tos", url: "https://www.bench.co/blog/tax-tips/1099-nec-vs-misc" },
          { label: "Form 1099 Filing and Reporting Requirements", url: "https://www.bench.co/blog/tax-tips/1099-reporting-requirements" },
        ],
      },
      {
        form: "1099-MISC",
        date: "March 2, 2026 (paper) / March 31, 2026 (electronic)",
        description:
          "If you made payments to non-employees in the last year (fees, benefits, commissions, prizes, and awards), a 1099-MISC is due March 31, 2026 electronically, or March 2, 2026 if filing by paper.",
        resources: [],
      },
    ],
  },
  {
    label: "S-Corps",
    filing: "Form 1120-S",
    deadlines: [
      {
        form: "Form 1120-S",
        date: "March 16, 2026",
        extensionDate: "September 15, 2026",
        description:
          "S-Corporation tax returns are due March 16. This date is also the deadline to file for an extension using Form 7004. Even with a filing extension, you still need to pay an estimate of your taxes by March 16.",
        resources: [
          { label: "S Corporation Tax Filing: Benefits, Deadlines, and How-To", url: "https://www.bench.co/blog/tax-tips/s-corp-taxes" },
          { label: "S Corp Schedule K-1 (Form 1120S): A Simple Guide", url: "https://www.bench.co/blog/tax-tips/form-1120s-k1" },
        ],
      },
    ],
  },
  {
    label: "Partnerships",
    filing: "Form 1065",
    deadlines: [
      {
        form: "Form 1065",
        date: "March 16, 2026",
        extensionDate: "September 15, 2026",
        description:
          "Partnership tax returns are due March 16. This date is also the deadline to file for an extension using Form 7004. Even with a filing extension, you still need to pay an estimate of your taxes by March 16.",
        resources: [
          { label: "How Are Partnerships Taxed? A Guide", url: "https://www.bench.co/blog/tax-tips/how-are-partnerships-taxed" },
          { label: "Schedule K-1 Tax Form for Partnerships: What to Know to File", url: "https://www.bench.co/blog/tax-tips/k1-tax-form" },
        ],
      },
    ],
  },
  {
    label: "C-Corps",
    filing: "Form 1120",
    deadlines: [
      {
        form: "Form 1120",
        date: "April 15, 2026",
        extensionDate: "October 15, 2026",
        description:
          "Corporate tax returns are due April 15. This date is also the deadline to file for an extension using Form 7004. Even with a filing extension, you still need to pay an estimate of your taxes by April 15.",
        resources: [
          { label: "Corporate Tax Form 1120—What Is It, How to File it", url: "https://www.bench.co/blog/tax-tips/tax-form-1120" },
          { label: "What Is Double Taxation? A Small Business Guide for C Corps", url: "https://www.bench.co/blog/tax-tips/double-taxation" },
        ],
      },
    ],
  },
  {
    label: "Sole Proprietors",
    filing: "Form 1040",
    deadlines: [
      {
        form: "Form 1040",
        date: "April 15, 2026",
        extensionDate: "October 15, 2026",
        description:
          "Sole proprietorship tax returns are due April 15. File for an extension using Form 4868. Even with a filing extension, you still need to pay an estimate of your taxes by April 15.",
        resources: [
          { label: "Sole Proprietorship Taxes: An Overview and Walkthrough", url: "https://www.bench.co/blog/tax-tips/sole-proprietorship-taxes" },
          { label: "Independent Contractor's Guide to Taxes (with Calculator)", url: "https://www.bench.co/blog/tax-tips/independent-contractor-tax-guide" },
        ],
      },
    ],
  },
];

export function TaxDeadlines() {
  const [activeTab, setActiveTab] = useState(0);

  const entity = ENTITY_TYPES[activeTab];

  return (
    <section id="tax-deadlines" className="bg-muted/50 border-y border-border py-20 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-xs font-bold uppercase tracking-widest mb-4 border border-accent/30">
            2026 Tax Deadlines
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary leading-tight mb-3">
            Mark Your Calendar
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            Here are the important dates you need to know for tax filing and getting an extension, organized by business entity type.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {ENTITY_TYPES.map((et, i) => (
            <button
              key={et.label}
              onClick={() => setActiveTab(i)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200",
                activeTab === i
                  ? "bg-secondary text-white border-secondary shadow-sm"
                  : "bg-white text-secondary border-border hover:border-secondary/50 hover:bg-secondary/5"
              )}
            >
              {et.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
          <div className="bg-secondary px-6 py-4">
            <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">
              Filing Form
            </p>
            <p className="text-white text-xl font-bold">{entity.filing}</p>
          </div>

          <div className="divide-y divide-border">
            {entity.deadlines.map((d) => (
              <div key={d.form} className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                      {d.form} Deadline
                    </p>
                    <p className="text-2xl font-extrabold text-accent">{d.date}</p>
                    {d.extensionDate && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Extension deadline: <span className="font-semibold text-foreground">{d.extensionDate}</span>
                      </p>
                    )}
                  </div>
                  <a
                    href="https://signup.bench.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center px-4 py-2 rounded-lg bg-accent text-secondary text-sm font-bold hover:bg-accent/90 transition-colors"
                  >
                    Get filing help →
                  </a>
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-4">{d.description}</p>
                {d.resources.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Resources</p>
                    <ul className="space-y-1">
                      {d.resources.map((r) => (
                        <li key={r.url}>
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            → {r.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
