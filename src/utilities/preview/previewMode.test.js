import { TextEncoder, TextDecoder } from "util";
jest.mock("axios", () => ({ interceptors: { request: { use: jest.fn() } } }));
global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

// eslint-disable-next-line import/first
import { sanitizeOverrides, encodeOverrides, decodeOverrides, SAFE_THEME_VALUE } from "./previewMode";

describe("preview links (T-010)", () => {
  test("a ?preview= link cannot switch the template or set the slogan", () => {
    const code = encodeOverrides({ template_id: 9, en_slogan: "<b>x</b>", ar_slogan: "<img src=x onerror=alert(1)>", font: "Inter" });
    expect(decodeOverrides(code)).toEqual({ font: "Inter" });
  });
  test("the Studio (postMessage, origin-checked) still may", () => {
    expect(sanitizeOverrides({ template_id: 9, en_slogan: "Hello" })).toEqual({ template_id: 9, en_slogan: "Hello" });
  });
  test("CSS-breaking theme values are dropped; real values kept", () => {
    const out = sanitizeOverrides({ theme: {
      mainColor: "#c8b896", textColor: "black", formColor: "rgba(0, 0, 0, 0.5)", categoryDisplayMode: "classic",
      categoryUnactiveText: "", hsl: "hsl(10, 50%, 50%)",
      evil1: "red}body{display:none}", evil2: "red;background:url(https://x)", evil3: "</style><script>1</script>", evil4: "expression(alert(1))",
    } }, { mode: "link" });
    expect(out.theme).toEqual({ mainColor: "#c8b896", textColor: "black", formColor: "rgba(0, 0, 0, 0.5)", categoryDisplayMode: "classic", categoryUnactiveText: "", hsl: "hsl(10, 50%, 50%)" });
  });
  test("SAFE_THEME_VALUE", () => {
    for (const ok of ["#fff", "#ffffff80", "white", "transparent", "rgb(1,2,3)", ""]) expect(SAFE_THEME_VALUE.test(ok)).toBe(true);
    for (const bad of ["red}", "a;b", "url(x)", "rgb(1,2,3);x", "#fff}"]) expect(SAFE_THEME_VALUE.test(bad)).toBe(false);
  });
  test("garbage codes decode to null", () => {
    expect(decodeOverrides("not-base64-json")).toBeNull();
  });
});
