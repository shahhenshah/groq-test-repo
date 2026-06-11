import assert from "node:assert/strict";
import test from "node:test";
import { findUserByEmail, parsePageLimit, renderDisplayName } from "../src/userLookup.js";

test("findUserByEmail normalizes input", () => {
  assert.equal(findUserByEmail(" ADA@example.com ")?.displayName, "Ada Lovelace");
});

test("renderDisplayName escapes HTML", () => {
  assert.equal(renderDisplayName("<script>alert(1)</script>"), "&lt;script&gt;alert(1)&lt;/script&gt;");
});

test("parsePageLimit clamps unsafe values", () => {
  assert.equal(parsePageLimit("-1"), 10);
  assert.equal(parsePageLimit("500"), 100);
});
