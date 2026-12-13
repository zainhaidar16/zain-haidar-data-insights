import test from "node:test";
import assert from "node:assert/strict";
import { sales, invoice, engagement, leads, lookup, draft } from "../src/lib/workflow-samples.ts";
test("sales only count valid unique rows", () =>
  assert.match(sales("a 0.1\nb 0.2\na 0.1\nc -2"), /^\$0.30.*2 flagged/));
test("invoice requires distinct fields and matching cents", () => {
  assert.match(invoice("Net 0.1\nTax 0.2\nTotal 0.30"), /Matched/);
  assert.match(invoice("Net 40\nTax 3\nTotal 45"), /Mismatch/);
  assert.match(invoice("Net 40\nNet 1\nTax 3\nTotal 43"), /Review required/);
});
test("unclassified requests do not create drafts", () => {
  assert.match(draft("login invoice"), /manual/);
  assert.match(draft("invoice"), /Unsent/);
});
test("CRM ignores case", () => assert.match(leads("a@b.co\nA@b.co"), /duplicate/));
test("unknown queries fall back to review", () => {
  assert.match(lookup("stock"), /No matching/);
  assert.match(lookup("returns"), /14 days/);
});
test("zero reach is handled", () => {
  assert.match(engagement("0 1 1 1"), /above zero/);
  assert.match(engagement("100 2 3 4"), /^9.00%/);
});
