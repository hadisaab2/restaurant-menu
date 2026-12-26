import { safeHref } from "./safeHref";
import { demoLoginLines } from "./demoLogin";
import { signInErrorText } from "../pages/adminauth";

describe("T-040 safeHref", () => {
  test("only http(s) links get an href", () => {
    expect(safeHref("https://instagram.com/x")).toBe("https://instagram.com/x");
    expect(safeHref(" http://a.b/c ")).toBe("http://a.b/c");
    expect(safeHref("javascript:alert(1)")).toBeUndefined();
    expect(safeHref("JaVaScRiPt:alert(1)")).toBeUndefined();
    expect(safeHref("data:text/html,<b>x</b>")).toBeUndefined();
    expect(safeHref(null)).toBeUndefined();
  });
});

describe("T-022 demo logins and sign-in messages", () => {
  test("demo logins are listed once per built demo, with the password the superadmin typed", () => {
    expect(demoLoginLines([{ username: "a" }, null, { login: { username: "b" } }, {}], "typed-pw")).toEqual(["a  /  typed-pw", "b  /  typed-pw"]);
    expect(demoLoginLines([{ username: "a" }])).toEqual(["a"]);
  });
  test("sign-in errors: rate limit and generic", () => {
    expect(signInErrorText({ response: { status: 429 } })).toMatch(/Too many attempts/);
    expect(signInErrorText({ response: { status: 401, data: { message: "Invalid username or password" } } })).toBe("Invalid credentials");
    expect(signInErrorText({ response: { status: 400, data: { message: "The current password is not right." } } })).toBe("The current password is not right.");
  });
});
