export interface Topic {
  id: string;
  number: number;
  title: string;
  content: string[];
  callout: string;
  sources: string[];
  category: string;
}

export const CATEGORIES = [
  "Legislative & Regulatory Changes",
  "AI, Automation & Technology",
  "Why Outsource Your Bookkeeping",
  "Practical Bookkeeping & Tax Tips"
] as const;

export const TOPICS: Topic[] = [
  {
    id: "topic1",
    number: 1,
    category: "Legislative & Regulatory Changes",
    title: "The One Big Beautiful Bill Act (OBBBA) — The Biggest Tax Overhaul Since TCJA",
    content: [
      "The OBBBA was signed into law on July 4, 2025. It permanently extends many TCJA provisions that were set to expire at the end of 2025 — preventing what would have been an estimated $4 trillion tax increase — while introducing entirely new deductions, credits, and compliance requirements that take effect in 2026.",
      "For small business owners, the OBBBA touches nearly every aspect of tax planning: depreciation, R&D expensing, pass-through income, payroll tax exclusions, 1099 reporting, childcare credits, and more."
    ],
    callout: "Why it matters to your bookkeeping: Updated payroll systems, new expense tracking categories, and revised documentation requirements mean your books need to be tighter than ever.",
    sources: ["AICPA", "Wolters Kluwer / CCH", "Morgan Stanley", "PwC"]
  },
  {
    id: "topic2",
    number: 2,
    category: "Legislative & Regulatory Changes",
    title: "100% Bonus Depreciation Is Back — And Permanent",
    content: [
      "The OBBBA permanently restores 100% bonus depreciation for qualifying property placed in service after January 19, 2025. Businesses can immediately deduct the full cost of qualifying equipment, machinery, vehicles, software, and other capital assets in the year of purchase."
    ],
    callout: "Bookkeeping tip: Asset purchases must be documented with precision — date acquired, placed-in-service date, cost basis, and asset classification.",
    sources: ["Wolters Kluwer / CCH", "CRI", "Financial Planning Association"]
  },
  {
    id: "topic3",
    number: 3,
    category: "Legislative & Regulatory Changes",
    title: "The QBI Deduction — Now Permanent & Easier to Qualify For",
    content: [
      "The 20% Qualified Business Income (QBI) deduction for pass-through entities is now permanent under the OBBBA. Starting in 2026, income ranges expand: $150,000 for joint filers, $75,000 for single filers. A new minimum deduction of $400 applies for anyone with at least $1,000 of QBI from an active business."
    ],
    callout: "What this means: More pass-through business owners will now qualify for a larger deduction. But you need accurate books.",
    sources: ["KLR", "CRI", "Financial Planning Association"]
  },
  {
    id: "topic4",
    number: 4,
    category: "Legislative & Regulatory Changes",
    title: "Section 174 R&D Expensing — Immediate Deduction Restored",
    content: [
      "Since 2022, businesses had been forced to capitalize and amortize domestic R&E expenditures over five years. The OBBBA reinstates immediate expensing of domestic R&E costs for tax years beginning after December 31, 2024. Eligible small businesses (avg gross receipts $31M or less) can file amended returns retroactively for 2022-2024. The election must be made before July 5, 2026."
    ],
    callout: "Action item: If your business capitalized R&D costs in 2022–2024, talk to your tax advisor about the retroactive expensing election. The July 2026 deadline is approaching.",
    sources: ["AICPA", "Financial Planning Association", "Wolters Kluwer"]
  },
  {
    id: "topic5",
    number: 5,
    category: "Legislative & Regulatory Changes",
    title: "New Deductions: No Tax on Tips, Overtime & Car Loan Interest",
    content: [
      "The OBBBA introduces several brand-new deductions on a new Schedule 1-A. Tips Deduction: employees in tip-earning occupations can deduct up to $12,500 annually ($25,000 for MFJ). Overtime Deduction: overtime wages up to a certain threshold become federally deductible. Car Loan Interest Deduction: new deduction for auto loan interest on domestically manufactured vehicles."
    ],
    callout: "Payroll impact: Employers need updated payroll software to handle the new calculations. Accurate hour and tip tracking is now a compliance requirement.",
    sources: ["CCH / Wolters Kluwer", "Uncle Kam Tax"]
  },
  {
    id: "topic6",
    number: 6,
    category: "Legislative & Regulatory Changes",
    title: "SALT Deduction Cap Raised to $40,000",
    content: [
      "The TCJA capped the SALT deduction at $10,000. The OBBBA temporarily raises this cap to $40,000, subject to a phase-out for higher earners, through 2029. The OBBBA also introduces a limitation on overall itemized deductions for the highest bracket."
    ],
    callout: "Planning note: The interplay between the SALT cap increase, the new charitable floor, and the itemized deduction limitation means multi-year tax projections are more important than ever.",
    sources: ["PwC", "Morgan Stanley", "CCH"]
  },
  {
    id: "topic7",
    number: 7,
    category: "Legislative & Regulatory Changes",
    title: "1099-NEC & 1099-MISC Threshold Jumps From $600 to $2,000",
    content: [
      "Starting with payments made in 2026, the reporting threshold for Form 1099-NEC and 1099-MISC increases from $600 to $2,000. Beginning in 2027, this threshold will be indexed for inflation. Fewer 1099s to issue, but all income remains taxable regardless."
    ],
    callout: "Bookkeeping reminder: Even though you may issue fewer 1099s, your W-9 collection and vendor payment tracking processes should remain airtight.",
    sources: ["OBBBA / IRS", "Avalara", "Landmark CPAs", "OnPay"]
  },
  {
    id: "topic8",
    number: 8,
    category: "Legislative & Regulatory Changes",
    title: "1099-K Returns to $20,000 and 200 Transactions",
    content: [
      "The OBBBA permanently reverts the Form 1099-K reporting threshold to $20,000 in total payments AND more than 200 transactions. Payment platforms like PayPal, Venmo, Stripe will only issue 1099-K forms when both thresholds are met."
    ],
    callout: "Key point: Whether or not you receive a 1099-K, all income from selling goods or services is taxable. Keep separate business and personal accounts on payment platforms.",
    sources: ["IRS FS-2025-08", "RSM", "TaxAct", "Avalara"]
  },
  {
    id: "topic9",
    number: 9,
    category: "Legislative & Regulatory Changes",
    title: "Employer Childcare & Paid Family/Medical Leave Credits Expanded",
    content: [
      "The employer-provided childcare credit jumps from 25% to 40% of eligible costs (50% for qualifying small businesses), with the maximum annual credit rising from $150,000 to $500,000 ($600,000 for small businesses). The Paid Family and Medical Leave (PFML) credit — worth up to 25% of wages — is now permanent."
    ],
    callout: "Opportunity: If your business subsidizes childcare or offers paid leave, these expanded credits can meaningfully reduce your tax liability.",
    sources: ["KLR", "CRI", "AICPA"]
  },
  {
    id: "topic10",
    number: 10,
    category: "Legislative & Regulatory Changes",
    title: "BOI Reporting — Domestic Companies Are Now Exempt",
    content: [
      "FinCEN issued an interim final rule in March 2025 that exempts all domestic U.S. companies and their U.S. person beneficial owners from BOI reporting under the Corporate Transparency Act. Only foreign entities registered to do business in U.S. states are now required to file."
    ],
    callout: "Bottom line: If your business is a domestically formed LLC, corporation, or partnership, you do not need to file a BOI report with FinCEN.",
    sources: ["FinCEN", "NFIB", "Federal Register"]
  },
  {
    id: "topic11",
    number: 11,
    category: "Legislative & Regulatory Changes",
    title: "IRS Modernization, Electronic Filing & the TAS Act",
    content: [
      "The bipartisan TAS Act (March 2026) includes 63 provisions aimed at overhauling IRS operations: tougher penalties for dishonest tax preparers, extension of the 'mailbox rule' to electronic submissions, and expanded taxpayer protections. AICPA has recommended expanding First Time Abatement to additional return types."
    ],
    callout: "Why this matters: Stronger preparer penalties mean accountability is rising. Working with reputable bookkeeping and tax professionals protects you.",
    sources: ["AICPA / Journal of Accountancy", "Senate Finance Committee"]
  },
  {
    id: "topic12",
    number: 12,
    category: "AI, Automation & Technology",
    title: "AI & Automation in Bookkeeping — 2026 Is the Execution Year",
    content: [
      "The global AI accounting market is projected to reach $10.87 billion in 2026. AI-powered transaction categorization is achieving 80–90% automation of routine bookkeeping tasks. Agentic AI systems can handle end-to-end processes like reconciliations and depreciation schedules. Human oversight remains critical for complex tax regulations and audit work."
    ],
    callout: "Bench advantage: The best bookkeeping services combine AI-powered automation with real human expertise.",
    sources: ["Accounting Today", "DualEntry", "GBQ", "Datamatics"]
  },
  {
    id: "topic13",
    number: 13,
    category: "Why Outsource Your Bookkeeping",
    title: "Why You Should Outsource Bookkeeping — Not DIY",
    content: [
      "27% of small businesses outsource financial tasks to save time. A SCORE survey found 39% of small business owners work 60+ hours/week. DIY bookkeeping hidden costs include: opportunity cost of data entry time, risk of miscategorization, IRS failure-to-deposit penalties of 2–15%, outdated financial data.",
      "Cost Comparison (2026): Freelance bookkeeper: $200–$800/month. Outsourced service: $500–$2,500/month. Full-time in-house: $4,500–$7,500/month (salary alone). Companies that outsource save 25–40% vs in-house staffing."
    ],
    callout: "The tipping point: If your revenue is growing, you're adding employees or contractors, your profitability is inconsistent, or you're paying 'surprise' taxes each year — it's time to stop DIY.",
    sources: ["Clutch", "SCORE", "Beancount.io", "GrowthForce"]
  },
  {
    id: "topic14",
    number: 14,
    category: "Why Outsource Your Bookkeeping",
    title: "Why Your CPA Shouldn't Handle Your Books",
    content: [
      "CPA hourly rates are trending upward (5–10% fee increases in 2026). Paying CPA rates for transaction categorization is expensive. Separation of duties reduces risk — when same firm handles bookkeeping and tax/audit work, you lose independence. CPAs are trained in tax law; bookkeepers are trained in efficient transaction processing. Big firms often lack bandwidth for small business daily bookkeeping.",
      "Best practice: Use a dedicated bookkeeping service for daily/monthly management, and a CPA for tax preparation, strategy, advisory."
    ],
    callout: "Best practice: Use a dedicated bookkeeping service (like Bench) for your daily/monthly financial management, and a CPA for tax preparation, strategy, and advisory.",
    sources: ["BudgetEase", "QuickBooks", "Found", "Toran Accounting"]
  },
  {
    id: "topic15",
    number: 15,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Tariff Impacts on Small Business Accounting",
    content: [
      "Rising tariffs on imports increase the cost of imported goods and must be included in inventory valuation under GAAP (ASC 330). Common bookkeeping mistakes: misclassifying tariff costs as general expenses; failing to adjust pricing models; not tracking tariff expenses separately; overlooking need to re-evaluate inventory at net realizable value."
    ],
    callout: "Action steps: Document every supplier and their shipping locations. Track tariff expenses separately. Build scenario-based budgets for different tariff levels.",
    sources: ["PwC", "KPMG", "Wolters Kluwer", "BELAY"]
  },
  {
    id: "topic16",
    number: 16,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Bookkeeping Best Practices That Maximize Tax Savings in 2026",
    content: [
      "The Quarterly Rhythm: Q1: Confirm bookkeeping categories, set owner pay plan, review prior-year return. Q2: Run year-to-date tax projection, adjust estimates. Q3: Assess retirement contribution targets, consider equipment timing. Q4: Final projection — bonuses, purchases, invoicing timing, year-end clean-up.",
      "Core Best Practices: Reconcile bank/credit card accounts monthly. Eliminate uncategorized transactions. Tie payroll totals to reports every period. Keep personal and business finances separate."
    ],
    callout: "The IRS is watching: Expense categorization plays a bigger role than ever. Misclassified expenses don't just create confusion — they result in missed deductions or raise audit flags.",
    sources: ["JTC CPAs", "Neovision", "IRS"]
  },
  {
    id: "topic17",
    number: 17,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Payroll Compliance Changes for 2026",
    content: [
      "Social Security wage base limit for 2026: $184,500. New OBBBA provisions require precise tracking and reporting of tip income and overtime hours. Paid family/medical leave credit requires documentation of leave policies. Backup withholding thresholds now align with new $2,000 1099 threshold."
    ],
    callout: "Payroll is a compliance minefield: A single missed payroll tax deadline can trigger penalties of 2–15% of unpaid taxes.",
    sources: ["IRS / EITC", "OBBBA", "Expensify"]
  },
  {
    id: "topic18",
    number: 18,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Cash Flow Forecasting & Real-Time Financial Reporting",
    content: [
      "Modern bookkeeping services deliver real-time dashboards showing profit and loss, cash position, outstanding invoices, and amounts owed. AI-powered forecasting tools can predict cash flow needs and flag potential shortfalls. This transforms bookkeeping from backward-looking compliance into forward-looking strategy."
    ],
    callout: "Growth signal: If you can't quickly answer 'How much profit did we make last month?' or 'What's our current cash runway?' — your financial management needs an upgrade.",
    sources: ["Beancount.io", "GBQ", "Bench"]
  },
  {
    id: "topic19",
    number: 19,
    category: "AI, Automation & Technology",
    title: "Data Privacy & Cybersecurity for Financial Data",
    content: [
      "State-level data privacy laws are expanding requirements for businesses that handle client financial data in 2026. Requirements include: encrypting all financial data, auditing access to sensitive records, maintaining documented compliance procedures. AI governance is becoming a regulatory focus."
    ],
    callout: "Outsourcing benefit: Professional bookkeeping firms invest in enterprise-grade security, SOC 2 compliance, and dedicated cybersecurity teams — protections most small businesses can't afford in-house.",
    sources: ["Botkeeper", "Accounting Today"]
  },
  {
    id: "topic20",
    number: 20,
    category: "AI, Automation & Technology",
    title: "Cloud Accounting & Tech Stack Consolidation",
    content: [
      "The dominant technology trend for 2026 is consolidation of fragmented tech stacks. AI features are being embedded directly into core accounting software (QuickBooks, Xero, CCH Axcess). Benefits: better data flow, reduced manual re-entry, stronger audit trails, simpler vendor management."
    ],
    callout: "Trend to watch: Real-time multi-user collaboration on tax returns and financial records, browser-based access replacing desktop clients, and AI-powered diagnostics.",
    sources: ["Accounting Today", "Wolters Kluwer", "Xero"]
  },
  {
    id: "topic21",
    number: 21,
    category: "Practical Bookkeeping & Tax Tips",
    title: "IRS Penalty Abatement & the First Time Abatement Program",
    content: [
      "The AICPA recommended in March 2026 that the IRS expand its First Time Abatement (FTA) program and allow taxpayers to reverse an automatically applied FTA in favor of reasonable cause. Many businesses pay penalties without realizing they may qualify for abatement."
    ],
    callout: "Money-saving opportunity: Many businesses pay IRS penalties without realizing they may qualify for abatement. Clean, well-documented books are the foundation for any successful abatement request.",
    sources: ["AICPA", "IRS"]
  },
  {
    id: "topic22",
    number: 22,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Section 179 Expensing — Limits Raised Under OBBBA",
    content: [
      "The OBBBA raises Section 179 expensing limit to $2.5 million with phase-outs beginning at $4 million, adjusted for inflation. Combined with permanent 100% bonus depreciation, businesses have maximum flexibility on capital expenditures. Key difference: Section 179 requires >50% business use."
    ],
    callout: "Tip: Maintain detailed records of when assets are placed in service and what percentage of use is for business.",
    sources: ["OBBBA", "NAHB", "CRI"]
  },
  {
    id: "topic23",
    number: 23,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Charitable Contribution Rule Changes",
    content: [
      "New 'floor' requires charitable contributions to exceed 0.5% of AGI before they become deductible. For C corporations, the deduction is reduced by 1% of taxable income while maintaining the 10% cap. Strategic timing and documentation become more important."
    ],
    callout: "Planning point: Consider bunching charitable contributions into alternating years to exceed the new floor, or explore donor-advised funds.",
    sources: ["PwC", "Financial Planning Association"]
  },
  {
    id: "topic24",
    number: 24,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Mileage Rates & Business Deduction Updates for 2026",
    content: [
      "The IRS standard mileage rate for business use in 2026 is 72.5 cents per mile. You must maintain a mileage log recording date, destination, business purpose, and miles driven for each trip. The IRS requires contemporaneous records."
    ],
    callout: "Tech tip: Use a mileage tracking app that logs trips automatically via GPS. This creates an audit-proof record with minimal effort.",
    sources: ["IRS", "JTC CPAs"]
  },
  {
    id: "topic25",
    number: 25,
    category: "Practical Bookkeeping & Tax Tips",
    title: "Choosing the Right Bookkeeping & Tax Partner for Your Business",
    content: [
      "What to look for: Industry-specific experience. Integration with your existing accounting software. Transparent pricing. Real human bookkeepers (not just software). Dedicated account manager. Tax preparation included or coordinated. AICPA recommends evaluating potential bookkeeping partners on their technology stack, communication cadence, service-level agreements, and track record with similar businesses."
    ],
    callout: "The Bench difference: Bench combines dedicated human bookkeepers with proprietary software to deliver accurate monthly financials, tax-ready reports, and a team that knows your business.",
    sources: ["AICPA", "SCORE", "Bench"]
  }
];
