import { safeHtml, sanitizeHtml } from "./safeHtml";

// Parse + serialise, so the comparison ignores only attribute-quote style.
const norm = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.innerHTML; };
const keeps = (html) => expect(sanitizeHtml(html)).toBe(norm(html));

describe("safeHtml keeps the formatting stores use", () => {
  test.each([
    ["paragraphs and breaks", "<p>Fresh <br>daily</p><p></p>"],
    ["div wrappers", "<div><div>Line one</div><div>Line two</div></div>"],
    ["bold and strong", "<p><b>Bold</b> and <strong>strong</strong> and <em>em</em> <i>i</i> <u>u</u> <s>s</s></p>"],
    ["lists", "<ul><li>One</li><li>Two</li></ul><ol><li>First</li></ol>"],
    ["headings and rule", "<h1>A</h1><h2>B</h2><h3>C</h3><h4>D</h4><h5>E</h5><h6>F</h6><hr>"],
    ["span colour style", '<p><span style="color: rgb(230, 0, 0);">Red</span></p>'],
    ["font-size and other styles", '<span style="font-size: 18px; font-weight: 700; background-color: #ffee00; text-align: center; font-family: Arial">x</span>'],
    ["paragraph alignment", '<p style="text-align: right;">يمين</p><p align="center" dir="rtl">x</p>'],
    ["font colour, size and face", '<font color="#ff0000" size="4" face="Verdana">Old editor</font>'],
    ["classes from editors", '<span class="ql-size-large">x</span><strong class="highlight">y</strong>'],
    ["https link with target and rel", '<a href="https://example.com/menu" target="_blank" rel="noopener noreferrer nofollow">Menu</a>'],
    ["wa.me link", '<a href="https://wa.me/96170000000" target="_blank" rel="noopener noreferrer">WhatsApp</a>'],
    ["mailto and tel links", '<a href="mailto:hello@example.com" rel="noopener noreferrer">Mail</a> <a href="tel:+96170000000" rel="noopener noreferrer">Call</a>'],
    ["code and blockquote", "<blockquote>Quote</blockquote><code>x</code><pre>y</pre>"],
    ["arabic text", "<p>مشاوي <strong>طازجة</strong></p>"],
  ])("%s", (_name, html) => keeps(html));
});

test("plain text without markup is returned unchanged", () => {
  expect(sanitizeHtml("Just text with & and > symbols")).toBe("Just text with & and > symbols");
});

describe("safeHtml removes active content", () => {
  test("script, iframe, object, embed, form, svg, img, style tags", () => {
    const out = sanitizeHtml('<p>ok</p><script>alert(1)</script><iframe src="https://x"></iframe><object data="x"></object><embed src="x"><form><input></form><svg><script>1</script></svg><img src=x onerror="alert(1)"><style>body{display:none}</style>');
    expect(out).toBe("<p>ok</p>");
  });
  test("on* handlers", () => {
    const out = sanitizeHtml('<p onclick="alert(1)" onmouseover="x()">hi</p><span onfocus="x" tabindex="1">a</span>');
    expect(out).not.toMatch(/on(click|mouseover|focus)/i);
    expect(out).toContain("hi");
  });
  test("javascript:, data: and vbscript: links lose their href", () => {
    for (const href of ["javascript:alert(1)", " JaVaScRiPt:alert(1)", "java&#x09;script:alert(1)", "data:text/html,<script>1</script>", "vbscript:x"]) {
      const out = sanitizeHtml(`<a href="${href}">x</a>`);
      expect(out).not.toMatch(/href/i);
      expect(out).toContain("x");
    }
  });
  test("relative and unknown-scheme links lose their href", () => {
    expect(sanitizeHtml('<a href="/admin">x</a>')).toBe("<a>x</a>");
    expect(sanitizeHtml('<a href="ftp://x">x</a>')).toBe("<a>x</a>");
  });
  test("rel always carries noopener noreferrer; odd targets become _blank", () => {
    const out = sanitizeHtml('<a href="https://x.com" target="evil">x</a><a href="https://y.com" rel="nofollow">y</a>');
    expect(out).toContain('target="_blank"');
    expect(out).toMatch(/rel="noopener noreferrer"/);
    expect(out).toMatch(/rel="nofollow noopener noreferrer"/);
  });
  test("data-* attributes are dropped", () => {
    expect(sanitizeHtml('<span data-x="1">a</span>')).toBe("<span>a</span>");
  });
  test("dangerous CSS declarations are dropped, the rest kept", () => {
    const out = sanitizeHtml('<span style="color: red; background: url(https://evil/x.png); position: fixed; width: expression(alert(1))">a</span>');
    expect(out).toContain("color: red");
    expect(out).not.toMatch(/url\(|position|expression/i);
    expect(sanitizeHtml('<span style="background-image: url(javascript:alert(1))">a</span>')).toBe("<span>a</span>");
  });
  test("the T-011 payload renders inert", () => {
    const div = document.createElement("div");
    div.innerHTML = sanitizeHtml(`<p>ok</p><img src=x onerror="document.title='XSS-T011'"><script>document.title='XSS2'</script>`);
    expect(div.textContent).toBe("ok");
    expect(div.querySelector("[onerror]")).toBeNull();
    expect(div.querySelector("script,img")).toBeNull();
  });
});

describe("safeHtml shape", () => {
  test("returns { __html } and tolerates null/undefined/numbers", () => {
    expect(safeHtml("<b>x</b>")).toEqual({ __html: "<b>x</b>" });
    expect(safeHtml(null)).toEqual({ __html: "" });
    expect(safeHtml(undefined)).toEqual({ __html: "" });
    expect(safeHtml(12)).toEqual({ __html: "12" });
  });
});
