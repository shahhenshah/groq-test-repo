const USERS = [
  { id: 1, email: "ada@example.com", displayName: "Ada Lovelace" },
  { id: 2, email: "grace@example.com", displayName: "Grace Hopper" }
];

export function findUserByEmail(email) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  return USERS.find((user) => user.email === normalizedEmail) ?? null;
}

export function renderDisplayName(displayName) {
  return escapeHtml(displayName);
}

export function parsePageLimit(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 10;
  }

  return Math.min(parsed, 100);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
