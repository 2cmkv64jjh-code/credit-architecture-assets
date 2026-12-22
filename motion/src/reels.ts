// Content for the 24 "Blueprint in 15" Reels. Every on-screen claim is sourced (see `src` notes).
export type Scene =
  | { kind: "counter"; value: number; prefix?: string; suffix?: string; label: string; sub?: string; dur?: number }
  | { kind: "bars"; title: string; items: { label: string; value: number; show: string }[]; max?: number; dur?: number }
  | { kind: "timeline"; title: string; steps: { t: string; text: string }[]; dur?: number }
  | { kind: "myth"; myth: string; fact: string; dur?: number }
  | { kind: "checklist"; title: string; items: string[]; dur?: number }
  | { kind: "compare"; title: string; left: { head: string; big: string; sub: string }; right: { head: string; big: string; sub: string }; dur?: number }
  | { kind: "grid"; title: string; items: { big: string; label: string }[]; dur?: number };

export type Reel = {
  n: number; date: string; hook: string[]; scenes: Scene[]; takeaway: string; caption: string; tags: string; src: string; note?: string; chip?: string; send?: string;
};

const T = "#credit #creditscore #financialliteracy #personalfinance #creditbuilding #moneytips #reels";

export const REELS: Reel[] = [
  { n: 1, date: "2026-12-19", hook: ["What's", "your", "score", "made of?"],
    scenes: [{ kind: "bars", title: "FICO® SCORE INGREDIENTS", max: 35, items: [
      { label: "Payment history", value: 35, show: "35%" }, { label: "Amounts owed", value: 30, show: "30%" },
      { label: "Length of history", value: 15, show: "15%" }, { label: "New credit", value: 10, show: "10%" },
      { label: "Credit mix", value: 10, show: "10%" }] }],
    takeaway: "Pay on time + keep balances low = 65% of the recipe.",
    caption: "What your FICO® Score is made of 🧪\n\nPayment history 35%, amounts owed 30%, length of history 15%, new credit 10%, credit mix 10%. Two habits cover most of it: pay on time and keep balances low.",
    tags: T, src: "myFICO: What's in my FICO Score" },
  { n: 2, date: "2026-12-20", hook: ["The", "minimum", "payment", "trap."],
    scenes: [
      { kind: "counter", value: 143, suffix: " mo", label: "to pay off $2,000 at 24% APR", sub: "paying only the minimum*" },
      { kind: "counter", value: 12, suffix: " mo", label: "paying $200 a month", sub: "same card, same APR" }],
    takeaway: "Same debt. 131 fewer months.",
    caption: "The minimum payment trap ⏳\n\n$2,000 at 24% APR, paying only the minimum: about 143 months. Paying $200 a month: about 12 months.\n\n*Minimum = interest + 1% of balance, $25 floor. Your card's formula may differ. Educational, not financial advice.",
    tags: T, src: "Computed (amortization)", note: "*Minimum = interest + 1% of balance, $25 floor. Cards vary." },
  { n: 3, date: "2026-12-21", hook: ["When", "does", "a late", "payment hit?"],
    scenes: [{ kind: "timeline", title: "LATE PAYMENT CLOCK", steps: [
      { t: "DAY 1", text: "Late fee may apply" }, { t: "DAY 30", text: "Can be reported to the bureaus" }, { t: "7 YEARS", text: "How long the late mark can stay" }] }],
    takeaway: "Missed one? Pay before day 30.",
    caption: "When a late payment hits your credit 🕒\n\nCreditors generally don't report a payment late until it's 30 days past due, though a late fee can hit sooner. Once reported, it can stay up to 7 years.",
    tags: T, src: "Equifax; Experian; CFPB" },
  { n: 4, date: "2026-12-22", hook: ["Scared to", "check your", "score?"], chip: "Here's what it really does", send: "someone who never checks",
    scenes: [{ kind: "myth", myth: "Checking your own score lowers it.", fact: "It's a soft inquiry. Zero impact." }],
    takeaway: "Check as often as you want.",
    caption: "Myth: checking your own score hurts it ❌\n\nChecking your own credit is a soft inquiry and doesn't affect your score. Hard inquiries come from applying for credit.",
    tags: T, src: "myFICO / Experian" },
  { n: 5, date: "2026-12-23", hook: ["That late", "payment has", "an end date."], chip: "Do the math on yours", send: "someone waiting it out",
    scenes: [
      { kind: "counter", value: 7, suffix: " yrs", label: "most negative info", sub: "late payments, collections" },
      { kind: "counter", value: 10, suffix: " yrs", label: "bankruptcy, at most", sub: "depends on the type" }],
    takeaway: "It fades. Recent history matters most.",
    caption: "How long negative info stays on your report 📆\n\nMost negative information can be reported for 7 years. Bankruptcies can stay up to 10 years.",
    tags: T, src: "CFPB: How long does information stay on my credit report?" },
  { n: 6, date: "2026-12-24", hook: ["Gifts now.", "Interest?", "$0."], chip: "If you do these 3 things", send: "your biggest gift giver",
    scenes: [{ kind: "checklist", title: "BEFORE THE NEXT STATEMENT", items: [
      "Pay in full by the due date", "Set autopay for at least the minimum", "Don't let one card max out"] }],
    takeaway: "Paid in full = no interest on purchases.",
    caption: "Holiday spending blueprint 🎁\n\nIf your card has a grace period, paying the full balance by the due date each month avoids interest on purchases. Autopay for at least the minimum protects you from a missed payment.",
    tags: T, src: "CFPB: grace period" },
  { n: 7, date: "2026-12-25", hook: ["Free gift.", "52 times", "a year."], chip: "And it's already yours", send: "someone who's never looked",
    scenes: [{ kind: "counter", value: 52, label: "free credit reports a year", sub: "from each bureau · AnnualCreditReport.com" }],
    takeaway: "Free. Weekly. Doesn't hurt your score.",
    caption: "A gift you can open every week 🎄\n\nEquifax, Experian and TransUnion each let you get a free credit report every week at AnnualCreditReport.com, the official site. Checking your own report never hurts your score.",
    tags: T, src: "FTC: Understanding your credit" },
  { n: 8, date: "2026-12-26", hook: ["Apply once.", "On file for", "2 years."], chip: "But it stops counting sooner", send: "someone about to apply",
    scenes: [{ kind: "timeline", title: "HARD INQUIRY LIFESPAN", steps: [
      { t: "DAY 1", text: "You apply, a hard pull is logged" }, { t: "12 MONTHS", text: "FICO® Scores stop counting it" }, { t: "2 YEARS", text: "It drops off your report" }] }],
    takeaway: "Space out applications.",
    caption: "The life of a hard inquiry 🔍\n\nInquiries stay on your credit report for two years, but FICO® Scores only consider inquiries from the past 12 months.",
    tags: T, src: "myFICO: Understanding FICO Scores" },
  { n: 9, date: "2026-12-27", hook: ["5 lenders.", "Count as", "1 inquiry."], chip: "Only inside this window", send: "someone car shopping",
    scenes: [{ kind: "compare", title: "RATE-SHOPPING WINDOW", left: { head: "NEWER FICO®", big: "45", sub: "days count as one" }, right: { head: "OLDER FICO + VANTAGE", big: "14", sub: "days count as one" } }],
    takeaway: "Shop in a tight window. Cards don't get one.",
    caption: "Shopping for a loan? Bunch your applications 🛒\n\nScoring models treat multiple mortgage, auto or student loan inquiries in a short window as one: 45 days in newer FICO® Scores, 14 in older FICO versions and VantageScore. Credit card applications don't get this treatment.",
    tags: T, src: "myFICO; Experian; CFPB" },
  { n: 10, date: "2026-12-28", hook: ["Wrong info", "on your", "report?"], chip: "Start the 30-day clock", send: "someone fighting an error",
    scenes: [{ kind: "timeline", title: "DISPUTE BLUEPRINT", steps: [
      { t: "STEP 1", text: "Dispute with the bureau and the company" }, { t: "30 DAYS", text: "They generally must investigate" }, { t: "RESULT", text: "Wrong info gets fixed or removed" }] }],
    takeaway: "Disputing is free. Do it yourself.",
    caption: "Found an error on your report? Dispute it 📝\n\nBoth the credit bureau and the company that reported the info generally must investigate within 30 days. It costs nothing to do yourself.",
    tags: T, src: "CFPB: How do I dispute an error on my credit report?" },
  { n: 11, date: "2026-12-29", hook: ["Lock out", "thieves", "for $0."], chip: "3 bureaus, 3 requests", send: "your parents",
    scenes: [{ kind: "checklist", title: "CREDIT FREEZE", items: [
      "Free, for anyone, any reason", "Place it at all 3 bureaus", "Lasts until you lift it"] }],
    takeaway: "Applying for credit? Lift it first.",
    caption: "Lock your credit for $0 🔒\n\nA credit freeze is free, available to anyone, and lasts until you lift it. Contact all three bureaus to place it, and lift it at the bureau a lender will use when you apply.",
    tags: T, src: "FTC: Credit freezes and fraud alerts" },
  { n: 12, date: "2026-12-30", hook: ["Closing a", "card can", "double this."], chip: "Same debt. Worse number.", send: "someone holding scissors",
    scenes: [{ kind: "compare", title: "$2,000 IN BALANCES", left: { head: "$10K TOTAL LIMIT", big: "20%", sub: "utilization" }, right: { head: "CLOSE A $5K CARD", big: "40%", sub: "utilization" } }],
    takeaway: "Same debt. Double the utilization.",
    caption: "Closing an old card can backfire ✂️\n\n$2,000 in balances on $10,000 of total limits is 20% utilization. Close a $5,000 card and the same $2,000 is now 40%.",
    tags: T, src: "Arithmetic" },
  { n: 13, date: "2026-12-31", hook: ["Do these 3", "before", "midnight."], chip: "Your 2027 credit reset", send: "your resolution buddy",
    scenes: [{ kind: "checklist", title: "3 MOVES FOR 2027", items: [
      "Pull your free reports", "Turn on autopay", "Pay in full when you can"] }],
    takeaway: "Small systems beat big resolutions.",
    caption: "Your New Year credit reset 🎆\n\n1. Pull your free reports at AnnualCreditReport.com\n2. Turn on autopay for at least the minimum\n3. Pay your full balance when you can to avoid interest",
    tags: T, src: "FTC; CFPB" },
  { n: 14, date: "2027-01-01", hook: ["Your card", "owes you", "21 days."], chip: "It's a federal rule", send: "someone who pays late",
    scenes: [{ kind: "counter", value: 21, suffix: " days", label: "minimum time between statement and due date", sub: "required for credit cards" }],
    takeaway: "Open it the day it lands.",
    caption: "Your credit card bill has a deadline rule 📬\n\nCard issuers must send your statement at least 21 days before the payment due date. Use those days: open it, check it, pay it.",
    tags: T, src: "Regulation Z, 12 CFR 1026.5" },
  { n: 15, date: "2027-01-02", hook: ["You paid it.", "Why is it", "still there?"], chip: "Depends on the score", send: "someone paying a collection",
    scenes: [{ kind: "myth", myth: "A paid collection disappears.", fact: "FICO 9/10 + VantageScore 3/4 ignore it. FICO 8 still counts it." }],
    takeaway: "Paying helps, but not with every model.",
    caption: "Does paying a collection erase it? 🤔\n\nNot exactly. FICO® 9 and 10 and VantageScore 3.0 and 4.0 ignore paid collections. FICO® 8, still widely used, can still count them.",
    tags: T, src: "Experian; Credit Karma" },
  { n: 16, date: "2027-01-03", hook: ["\"We'll delete", "everything.\""], chip: "Hear this? Read this first", send: "someone who got this pitch",
    scenes: [{ kind: "myth", myth: "A company can remove accurate negative info.", fact: "No one can legally remove accurate, timely info." }],
    takeaway: "Promise to delete it all = red flag.",
    caption: "\"We'll delete everything\" 🚩\n\nNo one can legally remove accurate and timely negative information from your credit report. Errors can be disputed, and you can do that yourself for free.",
    tags: T, src: "FTC: Credit repair" },
  { n: 17, date: "2027-01-04", hook: ["They want", "money", "upfront?"], chip: "Know this law first", send: "someone hiring credit repair",
    scenes: [{ kind: "counter", value: 0, prefix: "$", label: "they can legally charge upfront", sub: "Credit Repair Organizations Act" }],
    takeaway: "Asked to pay first? Walk away.",
    caption: "Credit repair asking for an upfront fee? 💸\n\nUnder the Credit Repair Organizations Act, credit repair companies can't charge you until they've completed the promised services.",
    tags: T, src: "FTC; CROA" },
  { n: 18, date: "2027-01-05", hook: ["Co-signing", "makes it", "your debt."], chip: "Read before you sign", send: "someone being asked to",
    scenes: [{ kind: "checklist", title: "WHAT CO-SIGNING MEANS", items: [
      "You can owe the full debt", "Missed payments can hit your credit", "Release is up to the lender"] }],
    takeaway: "Co-sign only what you could pay.",
    caption: "Before you co-sign ✍️\n\nCo-signing can make you responsible for the full debt, and missed payments can hurt your credit. You can ask to be released, but the lender decides.",
    tags: T, src: "FTC: Cosigning a loan FAQs" },
  { n: 19, date: "2027-01-06", hook: ["Same debt.", "$2,633", "difference."], chip: "$2,000 at 24% APR", send: "someone paying the minimum",
    scenes: [{ kind: "bars", title: "$2,000 AT 24% APR · TOTAL INTEREST", max: 2887, items: [
      { label: "Minimum only*", value: 2887, show: "$2,887" }, { label: "$100 a month", value: 580, show: "$580" }, { label: "$200 a month", value: 254, show: "$254" }] }],
    takeaway: "Every extra dollar is a raise.",
    caption: "What interest really costs 📉\n\n$2,000 at 24% APR, total interest paid:\nMinimum only: about $2,887\n$100/month: about $580\n$200/month: about $254\n\n*Minimum = interest + 1% of balance, $25 floor. Your card may differ. Educational, not financial advice.",
    tags: T, src: "Computed (amortization)", note: "*Minimum = interest + 1% of balance, $25 floor. Cards vary." },
  { n: 20, date: "2027-01-07", hook: ["One habit.", "$0 in", "interest."], chip: "Minimum vs. full balance", send: "someone paying the minimum",
    scenes: [{ kind: "compare", title: "WHAT YOU PAY", left: { head: "MINIMUM", big: "$$$", sub: "interest on what's left" }, right: { head: "FULL BALANCE", big: "$0", sub: "interest on purchases*" } }],
    takeaway: "Pay in full to keep your grace period.",
    caption: "Minimum or full balance? ⚖️\n\nIf your card has a grace period, paying the full balance by the due date avoids interest on purchases. Pay in full some months but not others and you can lose the grace period.\n\n*With a grace period, on purchases.",
    tags: T, src: "CFPB: grace period", note: "*On purchases, if your card has a grace period." },
  { n: 21, date: "2027-01-08", hook: ["Fraud alert", "or credit", "freeze?"], chip: "1 request vs. 3", send: "someone who got hacked",
    scenes: [{ kind: "compare", title: "HOW TO PLACE IT", left: { head: "FRAUD ALERT", big: "1", sub: "bureau tells the others" }, right: { head: "CREDIT FREEZE", big: "3", sub: "bureaus, contact each" } }],
    takeaway: "Both are free.",
    caption: "Fraud alert or credit freeze? 🛡️\n\nA fraud alert: contact one bureau and it tells the other two. A credit freeze: contact all three. Both are free.",
    tags: T, src: "FTC: Credit freezes and fraud alerts" },
  { n: 22, date: "2027-01-09", hook: ["Stop paying", "interest to", "build credit."], chip: "You never had to", send: "someone who carries a balance",
    scenes: [{ kind: "myth", myth: "Carrying a balance builds credit.", fact: "Paying in full builds it too, with no interest." }],
    takeaway: "Use the card. Pay it off.",
    caption: "Myth: you need to carry a balance to build credit ❌\n\nOn-time payments build your history. Paying your full balance by the due date can avoid interest on purchases entirely.",
    tags: T, src: "CFPB; myFICO" },
  { n: 23, date: "2027-01-10", hook: ["30.", "21.", "7."], chip: "3 credit numbers to know", send: "someone new to credit",
    scenes: [{ kind: "grid", title: "CREDIT NUMBERS", items: [
      { big: "30", label: "days late before it can be reported" }, { big: "21", label: "days from statement to due date" }, { big: "7", label: "years most negatives can stay" }] }],
    takeaway: "Save this one.",
    caption: "3 numbers to memorize 🔢\n\n30: days late before a payment is generally reported\n21: minimum days between your statement and due date\n7: years most negative info can stay",
    tags: T, src: "Equifax; Reg Z; CFPB" },
  { n: 24, date: "2027-01-11", hook: ["Screenshot", "this in", "3, 2, 1."], chip: "6 credit numbers, 1 screen", send: "your group chat",
    scenes: [{ kind: "grid", title: "THE CHEAT SHEET", items: [
      { big: "35%", label: "payment history" }, { big: "52", label: "free reports a year" }, { big: "$0", label: "upfront to credit repair" },
      { big: "2 yrs", label: "inquiries on report" }, { big: "21", label: "days to pay" }, { big: "7", label: "years for most negatives" }] }],
    takeaway: "Got it? Now save it.",
    caption: "24 Reels. One cheat sheet. 📌\n\n35% payment history · 52 free reports a year · $0 upfront to credit repair · 2 years for inquiries · 21 days to pay · 7 years for most negatives.\n\nSave it, share it.",
    tags: T, src: "myFICO; FTC; Reg Z; CFPB" },
];
