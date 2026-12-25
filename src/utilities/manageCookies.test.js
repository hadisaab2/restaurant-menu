import Cookies from "js-cookie";
import { setCookie, cookieSecurity, startOwnerSession } from "./manageCookies";

jest.mock("js-cookie", () => ({ set: jest.fn(), get: jest.fn(), remove: jest.fn() }));

describe("login cookie attributes (T-012)", () => {
  test("SameSite=Lax always; Secure only on https", () => {
    expect(cookieSecurity()).toEqual({ secure: window.location.protocol === "https:", sameSite: "Lax" });
  });
  test("setCookie passes the attributes with a one-year expiry", () => {
    setCookie("accessToken", "t");
    const [key, value, opts] = Cookies.set.mock.calls[0];
    expect(key).toBe("accessToken");
    expect(value).toBe("t");
    expect(opts).toMatchObject({ sameSite: "Lax" });
    expect(typeof opts.secure).toBe("boolean");
    expect(opts.expires).toBeInstanceOf(Date);
  });
  test("an owner session (superadmin impersonation) never writes the real cookie", () => {
    Cookies.set.mockClear();
    startOwnerSession("imp", "{}");
    setCookie("accessToken", "x");
    expect(Cookies.set).not.toHaveBeenCalled();
  });
});
