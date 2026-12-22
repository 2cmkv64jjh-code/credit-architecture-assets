// "The Credit Lab" — 24 single-image posts (1080x1350), Dec 19 – Jan 11, 8:15 AM ET.
export type Block =
  | { kind: "stat"; big: string; unit?: string; line: string }
  | { kind: "bars"; rows: { label: string; value: number; display: string; hot?: boolean }[]; caption?: string }
  | { kind: "timeline"; rows: { label: string; years: number; display: string }[]; max: number }
  | { kind: "list"; items: string[]; numbered?: boolean; bad?: boolean }
  | { kind: "clock"; from: number; to: number; note: string }
  | { kind: "compare"; left: { title: string; big: string; sub: string }; right: { title: string; big: string; sub: string } }
  | { kind: "formula"; lines: { k: string; v: string; hot?: boolean }[] }
  | { kind: "calendar"; big: string; line: string };

export type LabPost = {
  n: number;
  date: string; // YYYY-MM-DD
  tag: string; // small label top-left
  hook?: string; // big poster headline
  title: string; // headline (use \n)
  block: Block;
  takeaway: string;
  source: string;
  caption: string; // first line = hook
};

export const LAB: LabPost[] = [
  {
    n: 1, date: "2026-12-19", tag: "MATH", title: "Your APR,\nper day.",
    block: { kind: "formula", lines: [
      { k: "24% APR ÷ 365", v: "0.0658% / day" },
      { k: "On a $1,000 balance", v: "≈ $0.66 / day" },
      { k: "Over 30 days", v: "≈ $19.73", hot: true },
    ] },
    takeaway: "Card interest is usually figured daily. Smaller balances, sooner, mean less of it.",
    source: "Simple daily-rate illustration. Your card's method may differ.",
    caption: "Your APR, per day 🧪\n\nDivide your APR by 365 and you get a daily rate. At 24% APR, a $1,000 balance costs roughly 66 cents a day, about $20 over a month.\n\nSimple daily-rate illustration; your card's terms may differ. Educational, not financial advice.",
  },
  {
    n: 2, date: "2026-12-20", tag: "MATH", title: "$5,000 at 22%.\nPick your speed.",
    block: { kind: "bars", rows: [
      { label: "$150 / mo", value: 2798, display: "52 mo · $2,798 interest", hot: true },
      { label: "$250 / mo", value: 1286, display: "26 mo · $1,286 interest" },
      { label: "$500 / mo", value: 574, display: "12 mo · $574 interest" },
    ], caption: "Total interest paid" },
    takeaway: "Paying more each month shortens the timeline and shrinks the interest.",
    source: "Calculated: 22% APR, interest compounded monthly, no new charges.",
    caption: "$5,000 at 22%. Pick your speed 🏁\n\n$150/month: 52 months, about $2,798 in interest\n$250/month: 26 months, about $1,286\n$500/month: 12 months, about $574\n\nCalculated with monthly compounding and no new charges. Educational, not financial advice.",
  },
  {
    n: 3, date: "2026-12-21", tag: "LAW", title: "Two different\nclocks.",
    block: { kind: "compare",
      left: { title: "Lawsuit clock", big: "Varies", sub: "State statutes of limitations differ by state and debt type" },
      right: { title: "Report clock", big: "7 yrs", sub: "Most negative info can be reported for about 7 years" } },
    takeaway: "Some debts, like federal student loans, have no statute of limitations.",
    source: "Source: CFPB",
    caption: "Two different clocks ⏱️\n\nThe time a creditor can sue you (the statute of limitations) depends on your state and the type of debt. How long a debt can appear on your credit report is a separate clock: about 7 years for most negative information. Some debts, like federal student loans, have no statute of limitations.\n\nSource: CFPB. Not legal advice.",
  },
  {
    n: 4, date: "2026-12-22", tag: "RIGHTS", hook: "9:01 PM and a\ncollector calls?", title: "Collectors\nhave hours.",
    block: { kind: "clock", from: 8, to: 21, note: "Calls before 8 a.m. or after 9 p.m. your local time are presumed inconvenient." },
    takeaway: "You can also tell a collector which times and places don't work for you.",
    source: "Source: CFPB, Regulation F (12 CFR 1006.6)",
    caption: "Debt collectors have hours ⏰\n\nUnder federal rules, calls before 8 a.m. or after 9 p.m. your local time are generally considered inconvenient. Collectors also have to follow your instructions about times and places that don't work for you.\n\nSource: CFPB. Not legal advice.",
  },
  {
    n: 5, date: "2026-12-23", tag: "RIGHTS", hook: "Collection letter?\n30-day clock.", title: "Got a collection\nletter?",
    block: { kind: "list", numbered: true, items: [
      "A validation notice must come within 5 days of first contact",
      "It lists the amount and the creditor's name",
      "You have about 30 days to dispute in writing",
      "Your notice shows the exact date",
    ] },
    takeaway: "Dispute in writing and keep a copy.",
    source: "Source: FDCPA (15 U.S.C. 1692g), CFPB",
    caption: "Got a collection letter? 📨\n\nA debt collector has to send a validation notice within 5 days of first contacting you. It lists the amount and who the creditor is, and you get about 30 days to dispute in writing. Your notice shows the exact date.\n\nSource: FDCPA, CFPB. Not legal advice.",
  },
  {
    n: 6, date: "2026-12-24", tag: "HOLIDAY", hook: "Christmas Eve\nswipe limit?", title: "Christmas Eve\nswipe check.",
    block: { kind: "formula", lines: [
      { k: "Total limits", v: "$10,000" },
      { k: "30% guideline", v: "× 0.30" },
      { k: "Keep balances at or under", v: "$3,000", hot: true },
    ] },
    takeaway: "Experts often advise using no more than 30% of your total credit limit.",
    source: "Source: CFPB",
    caption: "Christmas Eve swipe check 🎄\n\nExperts often advise keeping your balances at no more than 30% of your total credit limit. With $10,000 in limits, that's $3,000 or less. Lower is generally better.\n\nSource: CFPB.",
  },
  {
    n: 7, date: "2026-12-25", tag: "GIFT IDEA", hook: "Best $0 gift\nfor your kid.", title: "Freeze your\nkid's credit.",
    block: { kind: "stat", big: "$0", line: "Credit freezes are free, including for children under 16." },
    takeaway: "A freeze makes it harder for someone to open accounts in your child's name.",
    source: "Source: FTC",
    caption: "Merry Christmas 🎁 Here's a gift that costs $0.\n\nIf your child is under 16, you can request a free credit freeze to make it harder for someone to open new accounts in their name.\n\nSource: FTC.",
  },
  {
    n: 8, date: "2026-12-26", tag: "RIGHTS", hook: "Denied?\nYou're owed this.", title: "Denied?\nAsk for this.",
    block: { kind: "stat", big: "60", unit: "days", line: "to request a free report from the bureau named in your adverse action notice." },
    takeaway: "Find out exactly what the lender saw.",
    source: "Source: FTC, Fair Credit Reporting Act",
    caption: "Denied? Ask for this 📄\n\nIf you're turned down for credit, a job, insurance or housing based on your credit report, you get an adverse action notice. Ask the credit bureau named in it for your free report within 60 days.\n\nSource: FTC.",
  },
  {
    n: 9, date: "2026-12-27", tag: "SECURITY", hook: "Fraud alerts\nexpire. When?", title: "Fraud alerts,\ntimed.",
    block: { kind: "timeline", max: 7, rows: [
      { label: "Initial fraud alert", years: 1, display: "1 year · renewable" },
      { label: "Active duty alert", years: 1, display: "1 year" },
      { label: "Extended fraud alert", years: 7, display: "7 years" },
    ] },
    takeaway: "All three are free.",
    source: "Source: FTC",
    caption: "Fraud alerts, timed 🛡️\n\nInitial fraud alert: 1 year, renewable\nActive duty alert: 1 year\nExtended fraud alert: 7 years\n\nAll three are free. Source: FTC.",
  },
  {
    n: 10, date: "2026-12-28", tag: "DATA", hook: "1 in 5 people\nhad a mistake.", title: "1 in 5.",
    block: { kind: "stat", big: "1 in 5", line: "consumers had an error on at least one of their three credit reports." },
    takeaway: "Check all three. Dispute what's wrong.",
    source: "Source: FTC credit report accuracy study (2012)",
    caption: "1 in 5 🔎\n\nIn an FTC study, one in five consumers had an error on at least one of their three credit reports. Check all three, and dispute anything that's wrong.\n\nSource: FTC.",
  },
  {
    n: 11, date: "2026-12-29", tag: "ANATOMY", hook: "What's hiding\nin your report?", title: "What's inside\nyour report.",
    block: { kind: "list", items: [
      "Personal info: name, addresses, SSN, birth date",
      "Accounts: cards, loans, balances, payment history",
      "Inquiries: who has pulled your report",
      "Public records: bankruptcies",
      "Collections",
    ] },
    takeaway: "Read every section, not just the score.",
    source: "Source: CFPB",
    caption: "What's inside your credit report 🧬\n\nPersonal info, your accounts and payment history, inquiries, bankruptcies and collections. Read every section, not just the score.\n\nSource: CFPB.",
  },
  {
    n: 12, date: "2026-12-30", tag: "TIMELINE", hook: "When does it\nfall off?", title: "How long it\nstays.",
    block: { kind: "timeline", max: 10, rows: [
      { label: "Hard inquiry", years: 2, display: "2 years" },
      { label: "Most negative info", years: 7, display: "7 years" },
      { label: "Bankruptcy", years: 10, display: "up to 10 years" },
    ] },
    takeaway: "Time helps. So does everything you do on time from here.",
    source: "Sources: myFICO, CFPB",
    caption: "How long it stays ⏳\n\nHard inquiry: 2 years\nMost negative info: about 7 years\nBankruptcy: up to 10 years\n\nSources: myFICO, CFPB.",
  },
  {
    n: 13, date: "2026-12-31", tag: "2027", hook: "52 free looks.\nUsed any?", title: "52 free\ncheckups.",
    block: { kind: "calendar", big: "52", line: "free reports a year from each bureau. That's one a week." },
    takeaway: "Get them at AnnualCreditReport.com. Pick a day, make it a habit.",
    source: "Source: FTC",
    caption: "2027 has 52 free checkups in it 📅\n\nYou can get free weekly credit reports from each of the three bureaus at AnnualCreditReport.com. Pick a day and make it a habit.\n\nSource: FTC.",
  },
  {
    n: 14, date: "2027-01-01", tag: "MATH", hook: "The number behind\n\"approved\".", title: "Your debt-to-\nincome ratio.",
    block: { kind: "formula", lines: [
      { k: "Monthly debt payments", v: "$1,500" },
      { k: "÷ Gross monthly income", v: "$5,000" },
      { k: "= DTI", v: "30%", hot: true },
    ] },
    takeaway: "Lenders use DTI to see how much of your income already goes to debt.",
    source: "Example figures. Source: CFPB",
    caption: "Happy New Year 🎉 Know your debt-to-income ratio.\n\nAdd up your monthly debt payments and divide by your gross monthly income. $1,500 ÷ $5,000 = 30%. Lenders use it to see how much of your income already goes to debt.\n\nExample figures. Source: CFPB.",
  },
  {
    n: 15, date: "2027-01-02", tag: "STUDENT LOANS", hook: "Student loan late?\nWatch day 90.", title: "The 90-day\nline.",
    block: { kind: "stat", big: "90", unit: "days", line: "Federal student loan delinquency gets reported to the credit bureaus at 90 days or more." },
    takeaway: "Behind? Call your servicer before day 90.",
    source: "Source: Federal Student Aid (studentaid.gov)",
    caption: "Federal student loans: the 90-day line 🎓\n\nIf you're delinquent on a federal student loan for 90 days or more, your servicer reports it to the national credit bureaus. If you're falling behind, call your servicer about your options.\n\nSource: studentaid.gov.",
  },
  {
    n: 16, date: "2027-01-03", tag: "WORKSHEET", hook: "What's your\nnumber?", title: "Find your\nutilization.",
    block: { kind: "formula", lines: [
      { k: "Card A", v: "$400 / $2,000" },
      { k: "Card B", v: "$200 / $3,000" },
      { k: "Total", v: "$600 / $5,000" },
      { k: "Utilization", v: "12%", hot: true },
    ] },
    takeaway: "Add all balances, divide by all limits.",
    source: "Example figures.",
    caption: "Find your utilization 📐\n\nAdd up your card balances, then divide by your total limits. $600 ÷ $5,000 = 12%. Save this and run your own numbers.\n\nExample figures.",
  },
  {
    n: 17, date: "2027-01-04", tag: "SECURITY", hook: "Stolen card?\nOne can cost more.", title: "Lost card?\nKnow your max.",
    block: { kind: "compare",
      left: { title: "Credit card", big: "$50", sub: "Maximum you might owe for unauthorized charges" },
      right: { title: "Debit card", big: "Depends", sub: "$50 if reported within 2 business days; more if you wait" } },
    takeaway: "Report a lost card right away.",
    source: "Source: FTC",
    caption: "Lost card? Know your max 💳\n\nCredit card: the most you might be responsible for is $50.\nDebit or ATM card: it depends on how quickly you report it, $50 if you report within 2 business days, more if you wait.\n\nSource: FTC.",
  },
  {
    n: 18, date: "2027-01-05", tag: "MATH", hook: "$1,000. 1 year.\n$0 paid.", title: "$1,000 left\nfor a year.",
    block: { kind: "bars", rows: [
      { label: "15% APR", value: 161, display: "$161" },
      { label: "20% APR", value: 219, display: "$219" },
      { label: "25% APR", value: 281, display: "$281" },
      { label: "30% APR", value: 345, display: "$345", hot: true },
    ], caption: "Interest on $1,000 after 12 months" },
    takeaway: "Rate matters. Shop it, and ask for lower.",
    source: "Calculated: compounded monthly, no payments or new charges.",
    caption: "$1,000 left for a year 📈\n\nInterest after 12 months with no payments:\n15% APR: $161\n20% APR: $219\n25% APR: $281\n30% APR: $345\n\nCalculated with monthly compounding. Educational, not financial advice.",
  },
  {
    n: 19, date: "2027-01-06", tag: "THE BIG 3", hook: "3 companies.\n3 files on you.", title: "Meet the\nbureaus.",
    block: { kind: "list", items: ["Equifax", "Experian", "TransUnion"] },
    takeaway: "Freeze and dispute with each one separately. Get all three reports at AnnualCreditReport.com.",
    source: "Source: FTC",
    caption: "Meet the bureaus 🏛️\n\nEquifax, Experian and TransUnion each keep their own file on you. Freeze and dispute with each one separately, and get all three reports free at AnnualCreditReport.com.\n\nSource: FTC.",
  },
  {
    n: 20, date: "2027-01-07", tag: "RIGHTS", hook: "Wrong charge?\nTick, tock.", title: "Billing error?\n60 days.",
    block: { kind: "stat", big: "60", unit: "days", line: "for your dispute letter to reach the card issuer after the first bill with the error." },
    takeaway: "Send it certified mail and keep copies.",
    source: "Source: FTC, Fair Credit Billing Act",
    caption: "Billing error? You have 60 days ✉️\n\nSend your dispute letter so it reaches your card issuer within 60 days after the first bill with the error was sent. Certified mail with a return receipt gives you proof.\n\nSource: FTC.",
  },
  {
    n: 21, date: "2027-01-08", tag: "ASK FIRST", hook: "Higher limit?\nAsk this first.", title: "Want a higher\nlimit?",
    block: { kind: "compare",
      left: { title: "Soft pull", big: "No effect", sub: "Doesn't affect your score" },
      right: { title: "Hard pull", big: "Inquiry", sub: "Can show on your report for 2 years" } },
    takeaway: "Ask your issuer which one it uses before you request.",
    source: "Source: myFICO",
    caption: "Want a higher limit? Ask first 🙋\n\nSome issuers review limit-increase requests with a soft pull, others with a hard pull. Ask which one before you request.\n\nEducational, not financial advice.",
  },
  {
    n: 22, date: "2027-01-09", tag: "RIGHTS", hook: "5 rights you\nalready have.", title: "Your credit\nreport rights.",
    block: { kind: "list", items: [
      "Know what's in your file",
      "Get free reports",
      "Dispute incomplete or inaccurate info",
      "Have errors corrected or deleted",
      "Limit who can see your report",
    ] },
    takeaway: "These come from the Fair Credit Reporting Act.",
    source: "Source: CFPB, Summary of Your Rights Under the FCRA",
    caption: "Your credit report rights ⚖️\n\nKnow what's in your file, get free reports, dispute inaccurate info, have errors corrected or deleted, and limit who can see your report.\n\nSource: CFPB. Not legal advice.",
  },
  {
    n: 23, date: "2027-01-10", tag: "RIGHTS", hook: "Collectors can't\ndo these 4 things.", title: "Collectors\ncan't do this.",
    block: { kind: "list", items: [
      "Harass or abuse you",
      "Lie about what you owe",
      "Threaten action they can't take",
      "Call at inconvenient times",
    ], bad: true },
    takeaway: "You can report problems to the CFPB.",
    source: "Source: CFPB, FDCPA",
    caption: "Debt collectors can't do this 🚫\n\nHarass or abuse you, lie about what you owe, threaten action they can't legally take, or call at inconvenient times. You can report problems to the CFPB.\n\nSource: CFPB. Not legal advice.",
  },
  {
    n: 24, date: "2027-01-11", tag: "RECAP", hook: "Screenshot\nthis.", title: "The Credit Lab\ncheat sheet.",
    block: { kind: "formula", lines: [
      { k: "Collector call hours", v: "8 a.m.–9 p.m." },
      { k: "Dispute a collection", v: "~30 days" },
      { k: "Denied? Free report", v: "60 days" },
      { k: "Billing error", v: "60 days" },
      { k: "Student loan reporting", v: "90 days" },
      { k: "Free reports a year", v: "52", hot: true },
    ] },
    takeaway: "Save it. Share it with someone who needs it.",
    source: "Sources: CFPB, FTC, studentaid.gov",
    caption: "The Credit Lab cheat sheet 📌\n\nCollector call hours: 8 a.m.–9 p.m.\nDispute a collection: about 30 days\nDenied? Free report: 60 days\nBilling error: 60 days\nStudent loan reporting: 90 days\nFree reports a year: 52\n\nSave it and share it.",
  },
];
