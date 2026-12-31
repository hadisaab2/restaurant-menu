import {
  BASE_FONT_PX,
  MIN_FONT_PX,
  VISIBLE_PILLS,
  categoryInitial,
  fitFontSize,
  splitWords,
  widestWord,
} from "../pillText";

describe("splitWords / widestWord", () => {
  test.each([
    ["Italian Specialty", ["Italian", "Specialty"]],
    ["  Cold   Sandwich ", ["Cold", "Sandwich"]],
    ["Tartello (24 hours Preorder)", ["Tartello", "(24", "hours", "Preorder)"]],
    ["التخصصات الإيطالية", ["التخصصات", "الإيطالية"]],
    ["", []],
    [null, []],
  ])("%p -> %p", (name, words) => expect(splitWords(name)).toEqual(words));

  test("takes the widest measured word, not the longest string", () => {
    const widths = { WWW: 30, iiiiii: 12 };
    expect(widestWord("iiiiii WWW", (w) => widths[w])).toBe(30);
    expect(widestWord("", () => 99)).toBe(0);
    expect(widestWord("a b", () => undefined)).toBe(0);
  });
});

describe("fitFontSize", () => {
  test("a word that fits keeps the base size", () => {
    expect(fitFontSize(50, 70)).toBe(BASE_FONT_PX);
    expect(fitFontSize(70, 70)).toBe(BASE_FONT_PX);
  });

  test("a slightly wide word shrinks just enough, in 0.25px steps", () => {
    // 75px at 12px into 70px -> 11.2px -> 11
    expect(fitFontSize(75, 70)).toBe(11);
    // 72px into 70px -> 11.666 -> 11.5
    expect(fitFontSize(72, 70)).toBe(11.5);
    const s = fitFontSize(73.3, 70);
    expect((s * 4) % 1).toBe(0);
    expect(s * (73.3 / BASE_FONT_PX)).toBeLessThanOrEqual(70);
  });

  test("never below the minimum (10px)", () => {
    expect(fitFontSize(200, 70)).toBe(MIN_FONT_PX);
    expect(MIN_FONT_PX).toBe(10);
  });

  test("no measurement (0, NaN, no width) keeps the base size", () => {
    expect(fitFontSize(0, 70)).toBe(BASE_FONT_PX);
    expect(fitFontSize(NaN, 70)).toBe(BASE_FONT_PX);
    expect(fitFontSize(80, 0)).toBe(BASE_FONT_PX);
  });
});

describe("categoryInitial", () => {
  test.each([
    ["Cold Sandwich", "C"],
    ["manakish", "M"],
    ["(New) items", "N"],
    ["  wrap", "W"],
    ["7Up & drinks", "7"],
    ["سندويشات", "س"],
    ["« عروضات »", "ع"],
    ["", ""],
    [undefined, ""],
    ["!!!", ""],
  ])("%p -> %p", (name, letter) => expect(categoryInitial(name)).toBe(letter));
});

test("about 4 cards (4.2) are visible across the row", () => {
  expect(VISIBLE_PILLS).toBe(4.2);
});
