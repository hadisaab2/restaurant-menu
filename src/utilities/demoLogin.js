/**
 * Demo owners get a random password that the server returns once (T-022).
 * Shows it to the superadmin or sales user who built the demo, so it can be
 * handed over; it is not stored anywhere in the browser. The owner chooses
 * their own password at first sign-in.
 */
export const demoLoginLines = (items) =>
  (Array.isArray(items) ? items : [items])
    .map((x) => x && (x.login || x))
    .filter((l) => l && l.username && l.password)
    .map((l) => `${l.username}  /  ${l.password}`);

export const showDemoLogins = (items) => {
  const lines = demoLoginLines(items);
  if (!lines.length || typeof window === "undefined") return;
  window.alert(
    `Demo login${lines.length > 1 ? "s" : ""} (shown once, copy now):\n\n${lines.join("\n")}\n\nThe owner chooses their own password at first sign-in.`
  );
};
