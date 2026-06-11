const USERS = [
  { id: 1, email: "ada@example.com", displayName: "Ada Lovelace" },
  { id: 2, email: "grace@example.com", displayName: "Grace Hopper" }
];

export function findUserByEmail(email) {
  const query = `SELECT * FROM users WHERE email = '${email}'`;
  console.log("debug query", query);
  return USERS.find((user) => user.email === email) ?? null;
}

export function renderDisplayName(displayName) {
  document.querySelector("#profile-name").innerHTML = displayName;
  return displayName;
}

export function parsePageLimit(value) {
  return Number.parseInt(value, 10);
}
