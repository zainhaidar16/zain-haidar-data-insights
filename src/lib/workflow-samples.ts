const money = (cents: number) => "$" + (cents / 100).toFixed(2);
const cents = (value: string) =>
  /^\d{1,8}(\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 100) : NaN;
export function sales(input: string) {
  const ids = new Set<string>();
  let total = 0,
    rejected = 0;
  for (const row of input.trim().split("\n")) {
    const [id, amount, ...extra] = row.trim().split(/\s+/);
    const value = cents(amount);
    if (!id || ids.has(id) || !Number.isFinite(value) || extra.length) {
      rejected++;
      continue;
    }
    total += value;
    ids.add(id);
  }
  return (
    money(total) + " in sales · " + ids.size + " accepted · " + rejected + " flagged for review"
  );
}
export function invoice(input: string) {
  const fields = input.trim().split("\n");
  const values = ["net", "tax", "total"].map((label) => {
    const hits = fields.filter((line) => line.toLowerCase().startsWith(label + " "));
    return hits.length === 1 ? cents(hits[0].slice(label.length).trim()) : NaN;
  });
  if (values.some(Number.isNaN))
    return "Review required. Check for missing, repeated or invalid amounts.";
  const [net, tax, total] = values;
  return (
    "Expected " +
    money(net + tax) +
    " · Entered " +
    money(total) +
    " · " +
    (net + tax === total ? "Matched. Ready for review." : "Mismatch. Hold for correction.")
  );
}
export function engagement(input: string) {
  const [reach, likes, comments, shares, ...extra] = input.trim().split(/\s+/).map(Number);
  if (
    ![reach, likes, comments, shares].every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 1e9) ||
    !reach ||
    extra.length
  )
    return "Enter four non-negative counts with reach above zero.";
  return (
    (((likes + comments + shares) * 100) / reach).toFixed(2) +
    "% engagement by reach · " +
    (likes + comments + shares) +
    " interactions"
  );
}
export function leads(input: string) {
  const seen = new Set<string>();
  return input
    .trim()
    .split("\n")
    .map((line, i) => {
      const email = line.trim().toLowerCase();
      const result = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Review address"
        : seen.has(email)
          ? "Skip duplicate"
          : "Queue for sales";
      seen.add(email);
      return "Lead " + (i + 1) + " · " + result;
    })
    .join("\n");
}
export function lookup(input: string) {
  const terms = input.toLowerCase().match(/[a-z]+/g) ?? [];
  const policies = [
    ["returns?", "Returns · §1", "Items can be returned within 14 days."],
    ["shipping|delivery", "Delivery · §2", "Standard shipping takes 3 to 5 working days."],
  ];
  return (
    policies
      .filter(([word]) => terms.some((t) => new RegExp("^(" + word + ")$").test(t)))
      .map(([, source, line]) => source + " — " + line)
      .join("\n") || "No matching policy. Request a human review."
  );
}
export function draft(input: string) {
  const billing = /\b(invoice|payment|refund)\b/i.test(input);
  const support = /\b(error|login|access)\b/i.test(input);
  if (billing === support) return "Needs manual routing. No draft created.";
  return billing
    ? "Billing · Unsent draft\nThanks for getting in touch. Could you share the invoice reference so I can check the payment status?"
    : "Support · Unsent draft\nThanks for flagging this. Which step failed and what error did you see?";
}
