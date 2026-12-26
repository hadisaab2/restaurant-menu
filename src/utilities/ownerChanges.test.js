import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import Cookies from "js-cookie";
import { isImageTooLarge, IMAGE_TOO_LARGE_MESSAGE, MAX_IMAGE_BYTES, compressForUpload, uploadErrorText } from "./imageUpload";
import { suggestPassword, ownerPasswordProblem } from "./demoLogin";
import { PASSWORD_TEXTS, checkNewPassword, changeErrorText, initialLang } from "../pages/restaurantdash/settings/password/texts";
import ChangePassword from "../pages/restaurantdash/settings/password";

jest.mock("browser-image-compression", () => jest.fn(async (file) => new Blob(["small"], { type: file.type })));
const imageCompression = require("browser-image-compression");

const fileOf = (bytes, type, name = "a.jpg") => {
  const f = new File(["x"], name, { type });
  Object.defineProperty(f, "size", { value: bytes });
  return f;
};

describe("20 MB image limit in the dashboards", () => {
  test("up to 20 MB passes; above is refused with a clear message", () => {
    expect(MAX_IMAGE_BYTES).toBe(20 * 1024 * 1024);
    expect(isImageTooLarge(fileOf(15 * 1024 * 1024, "image/jpeg"))).toBe(false);
    expect(isImageTooLarge(fileOf(20 * 1024 * 1024, "image/jpeg"))).toBe(false);
    expect(isImageTooLarge(fileOf(25 * 1024 * 1024, "image/jpeg"))).toBe(true);
    expect(IMAGE_TOO_LARGE_MESSAGE).toBe("Image must be 20 MB or smaller.");
  });
  test("large raster images are compressed before upload; small, SVG and GIF ones are sent as they are", async () => {
    // CRA resets mocks before each test, so the stand-in is set here.
    imageCompression.mockImplementation(async (file) => new Blob(["small"], { type: file.type }));
    const big = await compressForUpload(fileOf(15 * 1024 * 1024, "image/jpeg", "photo.jpg"));
    expect(imageCompression).toHaveBeenCalledTimes(1);
    expect(big.name).toBe("photo.jpg");
    expect(big.size).toBeLessThan(1024);
    const svg = fileOf(5 * 1024 * 1024, "image/svg+xml", "logo.svg");
    const gif = fileOf(5 * 1024 * 1024, "image/gif", "a.gif");
    const small = fileOf(200 * 1024, "image/png", "s.png");
    expect(await compressForUpload(svg)).toBe(svg);
    expect(await compressForUpload(gif)).toBe(gif);
    expect(await compressForUpload(small)).toBe(small);
    expect(imageCompression).toHaveBeenCalledTimes(1);
  });
  test("an API 413 shows its own message", () => {
    expect(uploadErrorText({ response: { status: 413, data: { message: "Each file must be 20 MB or smaller" } } })).toBe("Each file must be 20 MB or smaller");
    expect(uploadErrorText({ response: { status: 413 } })).toBe(IMAGE_TOO_LARGE_MESSAGE);
  });
});

describe("owner passwords set by the superadmin", () => {
  test("the suggestion is 10 readable characters; 6+ is required", () => {
    const s = suggestPassword();
    expect(s).toMatch(/^[a-km-zA-HJ-NP-Z2-9]{10}$/);
    expect(suggestPassword()).not.toBe(s);
    expect(ownerPasswordProblem("")).toMatch(/Enter/);
    expect(ownerPasswordProblem("12345")).toMatch(/at least 6/);
    expect(ownerPasswordProblem("123456")).toBeNull();
  });
});

describe("Settings → Password (owner)", () => {
  const en = PASSWORD_TEXTS.en;
  const ar = PASSWORD_TEXTS.ar;
  beforeEach(() => {
    localStorage.clear();
    Cookies.remove("accessToken");
    Cookies.remove("userInfo");
  });

  test("client checks: 8+, the two match, different from the current one", () => {
    expect(checkNewPassword({ current: "a", next: "1234567", confirm: "1234567" }, en)).toBe(en.tooShort(8));
    expect(checkNewPassword({ current: "a", next: "12345678", confirm: "12345679" }, en)).toBe(en.mismatch);
    expect(checkNewPassword({ current: "12345678", next: "12345678", confirm: "12345678" }, en)).toBe(en.sameAsCurrent);
    expect(checkNewPassword({ current: "a", next: "12345678", confirm: "12345678" }, en)).toBeNull();
  });
  test("API answers become messages in both languages", () => {
    const wrong = { response: { status: 400, data: { code: "wrong_current_password" } } };
    expect(changeErrorText(wrong, en)).toBe(en.wrongCurrent);
    expect(changeErrorText(wrong, ar)).toBe(ar.wrongCurrent);
    expect(changeErrorText({ response: { status: 429 } }, ar)).toBe(ar.tooMany);
    expect(changeErrorText({ response: { status: 403 } }, en)).toBe(en.ownerOnly);
    expect(changeErrorText({ response: { status: 500 } }, en)).toBe(en.failed);
  });
  test("every English label has an Arabic one", () => {
    expect(Object.keys(ar).sort()).toEqual(Object.keys(en).sort());
    expect(initialLang({ Lang: "ar" })).toBe("ar");
    expect(initialLang({ Lang: "en&ar" })).toBe("en");
  });
  test("renders in English, switches to Arabic right-to-left", () => {
    Cookies.set("userInfo", JSON.stringify({ role_id: 2, username: "drqa-b", Lang: "en" }));
    const { container } = render(<ChangePassword />);
    expect(screen.getByText(en.title)).toBeTruthy();
    expect(container.querySelector("form").getAttribute("dir")).toBe("ltr");
    fireEvent.click(screen.getByText(en.language));
    expect(screen.getByText(ar.title)).toBeTruthy();
    expect(container.querySelector("form").getAttribute("dir")).toBe("rtl");
    expect(screen.getByText(ar.current)).toBeTruthy();
  });
  test("saves through the owner endpoint and stores the fresh login", async () => {
    Cookies.set("userInfo", JSON.stringify({ role_id: 2, username: "drqa-b" }));
    Cookies.set("accessToken", "old.token.value");
    const fresh = `x.${btoa(JSON.stringify({ role_id: 2, user_id: 7 })).replace(/=+$/, "")}.y`;
    const post = jest.spyOn(axios, "post").mockResolvedValue({ data: { accessToken: fresh, user: { role_id: 2, user_id: 7, username: "drqa-b" } } });
    const { container } = render(<ChangePassword />);
    const [cur, next, confirm] = container.querySelectorAll('input[type="password"]');
    fireEvent.change(cur, { target: { value: "Set-by-SA" } });
    fireEvent.change(next, { target: { value: "Owner-own-1" } });
    fireEvent.change(confirm, { target: { value: "Owner-own-1" } });
    fireEvent.submit(container.querySelector("form"));
    await waitFor(() => expect(screen.getByText(en.done)).toBeTruthy());
    expect(post.mock.calls[0][0]).toMatch(/\/auth\/owner\/change-password$/);
    expect(post.mock.calls[0][1]).toEqual({ current_password: "Set-by-SA", new_password: "Owner-own-1" });
    expect(post.mock.calls[0][2].headers.Authorization).toBe("Bearer old.token.value");
    expect(Cookies.get("accessToken")).toBe(fresh);
    post.mockRestore();
  });
  test("a wrong current password shows the message and keeps the session", async () => {
    Cookies.set("userInfo", JSON.stringify({ role_id: 2, username: "drqa-b" }));
    Cookies.set("accessToken", "old.token.value");
    const post = jest.spyOn(axios, "post").mockRejectedValue({ response: { status: 400, data: { code: "wrong_current_password" } } });
    const { container } = render(<ChangePassword />);
    const [cur, next, confirm] = container.querySelectorAll('input[type="password"]');
    fireEvent.change(cur, { target: { value: "nope" } });
    fireEvent.change(next, { target: { value: "Owner-own-1" } });
    fireEvent.change(confirm, { target: { value: "Owner-own-1" } });
    fireEvent.submit(container.querySelector("form"));
    await waitFor(() => expect(screen.getByText(en.wrongCurrent)).toBeTruthy());
    expect(Cookies.get("accessToken")).toBe("old.token.value");
    post.mockRestore();
  });
});
