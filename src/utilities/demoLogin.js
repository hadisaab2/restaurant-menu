/**
 * Demo owner logins. The superadmin or sales user chooses the owner password
 * (6+ characters) when the demo is built; nothing is generated on the server,
 * and the owner signs in with it as it is (no forced change). The owner can
 * change it later in their dashboard (Settings → Password).
 */
export const MIN_OWNER_PASSWORD = 6;

// No look-alike characters (0/O, 1/l/I), so a suggestion is easy to read out.
const ALPHABET = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** A readable 10-character suggestion the superadmin can keep or overwrite. */
export const suggestPassword = (length = 10) => {
  const bytes = new Uint8Array(length);
  const c = typeof window !== "undefined" && window.crypto;
  if (c && c.getRandomValues) c.getRandomValues(bytes);
  else for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
};

/** The problem with a typed owner password, or null. */
export const ownerPasswordProblem = (pw) => {
  if (typeof pw !== "string" || !pw.trim()) return "Enter the owner's password.";
  if (pw.length < MIN_OWNER_PASSWORD) return `The owner's password needs at least ${MIN_OWNER_PASSWORD} characters.`;
  return null;
};

/**
 * Asks for the owner password of the demo(s) about to be built, prefilled
 * with a suggestion. Returns the password, or null when cancelled.
 */
export const askOwnerPassword = (count = 1) => {
  if (typeof window === "undefined") return null;
  let value = suggestPassword();
  for (;;) {
    const typed = window.prompt(
      count > 1
        ? `Owner password for these ${count} demos (at least ${MIN_OWNER_PASSWORD} characters). Keep the suggestion or type your own:`
        : `Owner password for this demo (at least ${MIN_OWNER_PASSWORD} characters). Keep the suggestion or type your own:`,
      value
    );
    if (typed === null) return null;
    const problem = ownerPasswordProblem(typed);
    if (!problem) return typed;
    window.alert(problem);
    value = typed;
  }
};

export const demoLoginLines = (items, password) =>
  (Array.isArray(items) ? items : [items])
    .map((x) => x && (x.login || x))
    .filter((l) => l && l.username)
    .map((l) => (password ? `${l.username}  /  ${password}` : l.username));

/** Shows the built demo login(s) so they can be handed over to the owner. */
export const showDemoLogins = (items, password) => {
  const lines = demoLoginLines(items, password);
  if (!lines.length || typeof window === "undefined") return;
  window.alert(
    `Demo login${lines.length > 1 ? "s" : ""}:\n\n${lines.join("\n")}\n\nThe owner signs in with this password and can change it in Settings → Password.`
  );
};
