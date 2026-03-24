import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string | JSX.Element;
}

const FAQS: FAQItem[] = [
  {
    question: "What kind of questions can I ask my tax team?",
    answer:
      "Your tax team can help you with a wide variety of income tax-related questions. Here are some examples: The IRS just sent me a letter — what does it mean? Do I have to pay quarterly estimates? Should I incorporate my business? Should I write off mileage or get a business vehicle? Would it be advantageous to switch to an S corp? Tax advisors are available year-round and can give recommendations based on your unique business needs.",
  },
  {
    question: "What tax deductions are available to small business owners?",
    answer:
      "Making the most of all your available tax deductions can save you hundreds — even thousands — of dollars at tax time. Common deductions include home office, vehicle use, business meals (50%), health insurance premiums, retirement contributions, education, equipment (via Section 179 or bonus depreciation), and professional services. As a small business owner, it can be difficult to know what's relevant to you — a dedicated tax advisor can ensure you capture every eligible deduction.",
  },
  {
    question: "Will Bench file my personal taxes?",
    answer:
      "Yes! Personal federal and state income tax filings are included for sole proprietors in the Bookkeeping & Tax plan. For S-Corps, C-Corps, and Partnerships, you can add on personal filing for one partner or shareholder for just $59/mo when billed annually or $69/mo when billed monthly.",
  },
  {
    question: "Do I have to make estimated tax payments?",
    answer:
      "If you intend to file as a sole proprietor, a partnership, S corporation shareholder, and/or a self-employed individual, you'll generally need to make estimated quarterly tax payments if you will owe taxes of $1,000 or more. Businesses that file as a corporation generally need to make estimated tax payments if they expect to owe $500 or more in tax for the year. If you meet these IRS minimums, then you'll likely have to file estimated quarterly taxes.",
  },
  {
    question: "How much does it cost to file business taxes?",
    answer:
      "Tax professionals may structure their service pricing differently. Many charge a flat fee per return, while others charge an hourly rate. Hiring a CPA or accountant to file your taxes typically costs between $220 and $800, depending on the size, complexity, and type of business. You'll pay more if your business records are messy or your bookkeeping isn't accurate and tax-ready. Working with a combined bookkeeping and tax service like Bench ensures your records are always tax-ready, minimizing filing costs.",
  },
  {
    question: "What happens if I miss a tax deadline?",
    answer:
      "Missing a tax deadline can result in failure-to-file and failure-to-pay penalties from the IRS. Failure-to-file penalties are typically 5% of unpaid taxes per month, up to 25%. Failure-to-pay penalties are 0.5% per month. However, many businesses qualify for IRS penalty abatement programs — including the First Time Abatement (FTA) program — if they have clean compliance history. Clean, well-documented books are essential for any successful abatement request.",
  },
  {
    question: "What's the difference between a tax deduction and a tax credit?",
    answer:
      "A tax deduction reduces your taxable income — so a $1,000 deduction saves you taxes at your marginal rate (e.g., $220 if you're in the 22% bracket). A tax credit reduces your actual tax bill dollar-for-dollar — so a $1,000 credit saves you exactly $1,000 in taxes. Credits are generally more valuable. Key 2026 credits for businesses include the expanded employer childcare credit (up to $600,000) and the Paid Family and Medical Leave credit (up to 25% of wages).",
  },
];

export function TaxFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="tax-faq" className="py-20 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-xs font-bold uppercase tracking-widest mb-4 border border-accent/30">
            Tax FAQs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary leading-tight mb-3">
            What Small Business Owners Ask During Tax Season
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            Answers to the most common questions from business owners filing their taxes in 2026.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white border border-border rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
              >
                <span className="font-semibold text-secondary text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                <span
                  className="shrink-0 w-6 h-6 rounded-full border-2 border-secondary/30 flex items-center justify-center text-secondary font-bold text-lg leading-none transition-transform"
                  style={{ transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-sm text-foreground leading-relaxed border-t border-border/50 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
