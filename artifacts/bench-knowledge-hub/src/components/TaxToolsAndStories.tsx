const TOOLS = [
  {
    tag: "Tool",
    title: "Self-Employed Tax Deductions List",
    description:
      "Use this free tool to generate a list of commonly available tax deductions for your industry. Find out exactly which write-offs apply to you.",
    url: "https://www.bench.co/tools/tax-deductions-calculator",
    cta: "Get my list",
  },
  {
    tag: "Free Guide",
    title: "U.S. Small Business Tax Filing Checklist",
    description:
      "Download the free tax filing checklist to find out exactly what documents you need to gather ahead of preparing your tax return for your specific filing type.",
    url: "https://www.bench.co/blog/resources/small-business-tax-checklist",
    cta: "Get the checklist",
  },
  {
    tag: "Webinar",
    title: "Critical Year-End Tax Strategies for Small Business",
    description:
      "Watch the on-demand webinar where experts share last-minute tax moves to make before December 31 that could save your small business thousands.",
    url: "https://www.bench.co/thanks/year-end-tax-strategies-webinar",
    cta: "Watch now",
  },
];

const QUICK_LINKS = {
  "Tax Filing 101": [
    { label: "Estimated (Quarterly) Tax Payments Calculator", url: "https://www.bench.co/tools/quarterly-tax-calculator" },
    { label: "How To File And Pay Small Business Taxes", url: "https://www.bench.co/blog/tax-tips/small-business-taxes" },
    { label: "What is Taxable Income? And How do You Calculate It?", url: "https://www.bench.co/blog/tax-tips/taxable-income" },
    { label: "10 Red Flags That Trigger an IRS Audit", url: "https://www.bench.co/blog/tax-tips/irs-audit-triggers" },
  ],
  "How to Maximize Your Return": [
    { label: "17 Big Tax Deductions (Write-Offs) for Businesses", url: "https://www.bench.co/blog/tax-tips/small-business-tax-deductions" },
    { label: "Tax Credits vs. Tax Deductions: What's the Difference?", url: "https://www.bench.co/blog/tax-tips/tax-credit-vs-deduction" },
    { label: "How to Deduct Meals and Entertainment", url: "https://www.bench.co/blog/tax-tips/deduct-meals-entertainment" },
    { label: "How to Reduce Your Tax Bill With Itemized Deductions", url: "https://www.bench.co/blog/tax-tips/itemized-deductions" },
  ],
  "Tax Planning & Strategy": [
    { label: "Tax Liability: What It Is and How to Calculate It", url: "https://www.bench.co/blog/tax-tips/calculate-tax-liability" },
    { label: "What is Depreciation and How to Calculate It", url: "https://www.bench.co/blog/tax-tips/depreciation" },
    { label: "Everything You Need to Know About Reporting Non-Employee Compensation", url: "https://www.bench.co/blog/tax-tips/1099-nec-guide" },
    { label: "Tax Extensions Explained", url: "https://www.bench.co/blog/tax-tips/how-to-submit-tax-extension" },
  ],
};

const CUSTOMER_STORIES = [
  {
    name: "Steve Schmidt",
    headline: "From Financial Crisis to Success",
    summary:
      "How seasoned entrepreneur Steve Schmidt bounced back from a financial setback with the help of professional bookkeeping services.",
    url: "https://www.bench.co/blog/small-business-stories/from-financial-crisis-to-success",
  },
  {
    name: "Patty Dominguez",
    headline: "Transforming Her Business Journey",
    summary:
      "Patty is a business coach for solopreneurs and host of the Positioning to Profit podcast. She made it her mission to help other women grow their businesses while staying true to their values.",
    url: "https://www.bench.co/blog/small-business-stories/how-bench-helped-transform-her-business-journey",
  },
  {
    name: "Lyndsey Capouano",
    headline: "Building a Business Foundation",
    summary:
      "Lyndsey knew exactly what support systems her Florida-based social media and content marketing agency needed to have in place from day one.",
    url: "https://www.bench.co/blog/small-business-stories/how-bench-helped-this-entrepreneur-start-out-strong",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Recently at the bank, I was asked for a profit and loss statement to discuss my business growth and I instantly logged in, downloaded it, and handed it over. The accessibility and transparency provide instant data without any hassles.",
    name: "Myca Williamson",
    title: "Founder, Myca Raquel",
  },
  {
    quote:
      "I appreciate the unique blend of software and hands-on service. I always evaluate tools based on whether they simplify my life or add to my workload. The time saved was definitely worth the investment.",
    name: "Kamila Gorina",
    title: "Founder, Heart Behind the Hustle",
  },
  {
    quote:
      "I tried doing my numbers and filing taxes myself, and then I continued to try, and I just was like, I'm spending way too much time being miserable doing this.",
    name: "Taylor Tieman",
    title: "Founder, Taylor M. Tieman, ESQ.",
  },
];

export function TaxToolsAndStories() {
  return (
    <>
      <section id="tools-resources" className="bg-muted/50 border-y border-border py-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-xs font-bold uppercase tracking-widest mb-4 border border-accent/30">
              Free Resources
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary leading-tight mb-3">
              Tax Prep & Filing Tools
            </h2>
            <p className="text-muted-foreground text-base max-w-2xl">
              Tackle your taxes with free checklists, webinars, and strategies designed for stress-free filing.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mb-14">
            {TOOLS.map((tool) => (
              <a
                key={tool.title}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-border p-6 flex flex-col hover:shadow-md hover:border-secondary/30 transition-all duration-200"
              >
                <span className="inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-accent/20 text-secondary mb-4 self-start">
                  {tool.tag}
                </span>
                <h3 className="font-bold text-secondary text-sm mb-2 leading-snug group-hover:text-primary transition-colors">
                  {tool.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed flex-grow mb-4">{tool.description}</p>
                <span className="text-primary text-xs font-bold">{tool.cta} →</span>
              </a>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {Object.entries(QUICK_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="font-bold text-secondary text-sm mb-3 uppercase tracking-wide">{heading}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-primary transition-colors leading-relaxed"
                      >
                        → {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="customer-stories" className="py-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-xs font-bold uppercase tracking-widest mb-4 border border-accent/30">
              Real Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary leading-tight mb-3">
              Behind Every Small Business, There's Smart Tax Planning
            </h2>
            <p className="text-muted-foreground text-base max-w-2xl">
              See how entrepreneurs put their financials to work — and what changed when they stopped going it alone.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            {CUSTOMER_STORIES.map((story) => (
              <a
                key={story.name}
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-border p-6 flex flex-col hover:shadow-md hover:border-secondary/30 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-4 text-secondary font-bold text-lg">
                  {story.name[0]}
                </div>
                <h3 className="font-bold text-secondary text-sm mb-1">{story.name}</h3>
                <p className="text-xs font-semibold text-accent mb-3">{story.headline}</p>
                <p className="text-muted-foreground text-xs leading-relaxed flex-grow mb-4">{story.summary}</p>
                <span className="text-primary text-xs font-bold group-hover:underline">Learn more →</span>
              </a>
            ))}
          </div>

          <div className="space-y-4">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="bg-secondary rounded-2xl px-8 py-6 flex flex-col sm:flex-row sm:items-start gap-4"
              >
                <span className="text-accent text-4xl font-serif leading-none shrink-0 mt-1">&ldquo;</span>
                <div>
                  <p className="text-white/90 text-sm leading-relaxed italic mb-3">{t.quote}</p>
                  <p className="text-accent text-xs font-bold">{t.name}</p>
                  <p className="text-white/50 text-xs">{t.title}</p>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
