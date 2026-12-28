/**
 * The WhatsApp order message must show everything the customer chose:
 * each piece in a box (with repeats), each spot's add-ons with their prices,
 * the dips, extra choices, sizes, removals, notes, line prices and totals,
 * in every template and item format, in English and Arabic.
 */
import { buildStyledMessage, WHATSAPP_TEMPLATES, ITEM_FORMATS } from "./whatsappTemplates";
import { addToCart } from "../redux/cart/cartActions";
import { boxInfo, boxSelection, unitPrice } from "../pages/theme10/model";
import { serializeOptions } from "../product-options/schema";

const opts = (extra) => JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], ...extra });
const CHICKEN = { id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 4, boxPriceModifier: 2 };
const pestolina = {
  id: 9021, en_name: "Pestolina", ar_name: "بستولينا", en_price: "14", priority: 3, category_id: 1,
  form_json: opts({ boxPrice: 5, addons: [CHICKEN] }),
};
const margherita = { id: 9011, en_name: "Margherita", ar_name: "مارغريتا", en_price: "12.5", priority: 4, category_id: 1, form_json: opts({ boxPrice: 4.5 }) };
const burrata = { id: 9029, en_name: "Burrata Mia", ar_name: "بوراتا ميا", en_price: "9", priority: 1, category_id: 2, form_json: opts({ boxPrice: 6 }) };
const categories = [
  { id: 1, en_category: "Pizza", products: [margherita, pestolina] },
  { id: 2, en_category: "Panuzzo", products: [burrata] },
];
const tripleBox = {
  id: 9043, en_name: "The Triple Box", ar_name: "العلبة الثلاثية", en_price: "0", category_id: 3,
  form_json: JSON.stringify({
    version: 2, sizes: [], addons: [], removals: [],
    builder: { enabled: true, kind: "box", priceBy: "items", dips: 3 },
    groups: [
      { id: "pz", labelEn: "Pizzas or Panuzzo", labelAr: "بيتزا أو بانوزو", type: "multi", required: true, max: null, count: 3, items: [], source: { categoryId: 1, also: [{ categoryId: 2, shape: "rect" }] } },
      { id: "dip", labelEn: "Extra dip", labelAr: "صلصة إضافية", type: "multi", required: false, max: 2, items: [
        { id: "garlic", labelEn: "Garlic", labelAr: "ثوم", priceModifier: 1, maxQty: 1 },
        { id: "ranch", labelEn: "Ranch", labelAr: "رانش", priceModifier: 0, maxQty: 1 },
      ] },
    ],
  }),
};

// What the theme 10 builder puts in the cart.
const boxLine = () => {
  const info = boxInfo(tripleBox, { id: 3 }, categories);
  const sel = boxSelection(info, ["9021", "9021", "9029"], { groups: { dip: { garlic: 1, ranch: 1 } } }, [["chk"], [], []]);
  const unit = unitPrice(tripleBox, { id: 3 }, info.options, sel);
  const { item } = addToCart("napotelli", { ...tripleBox, form_json: serializeOptions(info.options) }, 2, sel, unit, "Cut in 8").payload;
  return item;
};
// A single Pestolina, Large, with Chicken and without basil.
const singleLine = () => {
  const product = {
    ...pestolina,
    category: { en_category: "Pizza", ar_category: "بيتزا" },
    form_json: opts({
      boxPrice: 5,
      sizes: [{ id: "lg", labelEn: "Large", labelAr: "كبير", priceModifier: 16, priceMode: "absolute" }],
      addons: [CHICKEN],
      removals: [{ id: "basil", labelEn: "Basil", labelAr: "حبق" }],
    }),
  };
  return addToCart("napotelli", product, 1, { sizeId: "lg", addonIds: ["chk"], removalIds: ["basil"] }, 20, "").payload.item;
};

const params = (lang, itemFormat = "default") => ({
  restaurantName: "Napotelli",
  orderType: "Delivery",
  cart: [boxLine(), singleLine()],
  currencySymbol: "$",
  activeLanguage: lang,
  customerName: "Test Customer",
  customerPhone: "+961 70 000 000",
  fullAddress: "Test Street 1",
  note: "Ring twice",
  itemFormat,
});

beforeAll(() => {
  jest.useFakeTimers();
  // local time, so the snapshot reads 08:30 pm in any time zone
  jest.setSystemTime(new Date(2026, 11, 28, 20, 30));
});
afterAll(() => jest.useRealTimers());

test("the box line costs 19$: 5+2 + 5 + 6 (panuzzo) + 1 (garlic dip)", () => {
  expect(boxLine().price).toBe(19);
});

test("English, classic: every choice of the box and of the single pizza is in the message", () => {
  const msg = buildStyledMessage("classic", params("en"));
  [
    "1. *The Triple Box*",
    "    2x 19$ = *38$*",
    "    *Pizzas or Panuzzo:*",
    "      - Pestolina — 5$",
    "      - Pestolina + Chicken (+2$) — 7$",
    "      - Burrata Mia — 6$",
    "    *Extra dip:*",
    "      - Garlic — 1$",
    "      - Ranch",
    "    *Included:*",
    "      - 3 dips",
    "    > _Cut in 8_",
    "2. *Pestolina*",
    "    Pizza",
    "    1x 20$ = *20$*",
    "    *Size:*",
    "      - Large",
    "    *Add ons:*",
    "      - Chicken (+4$)",
    "    *Remove:*",
    "      - Basil",
    "*Total: 58$*",
    "*Note:* _Ring twice_",
  ].forEach((line) => expect(msg).toContain(line));
  expect(msg).not.toMatch(/::/);
});

test("Arabic: same content with Arabic labels", () => {
  const msg = buildStyledMessage("classic", params("ar"));
  [
    "1. *العلبة الثلاثية*",
    "    *بيتزا أو بانوزو:*",
    "      - بستولينا — 5$",
    "      - بستولينا + دجاج (+2$) — 7$",
    "      - بوراتا ميا — 6$",
    "    *صلصة إضافية:*",
    "      - ثوم — 1$",
    "    *مع العلبة:*",
    "      - 3 صلصات",
    "    *الحجم:*",
    "      - كبير",
    "    *الإضافات:*",
    "      - دجاج (+4$)",
    "    *بدون:*",
    "      - حبق",
  ].forEach((line) => expect(msg).toContain(line));
  expect(msg).not.toMatch(/::/);
});

const ALL = [...WHATSAPP_TEMPLATES.map((t) => t.id)];
describe.each(["en", "ar"])("every template and item format (%s)", (lang) => {
  test.each(ALL)("template %s", (id) => {
    ITEM_FORMATS.forEach((f) => {
      const msg = buildStyledMessage(id, params(lang, f.id));
      expect(msg).toContain(lang === "ar" ? "بستولينا + دجاج (+2$) — 7$" : "Pestolina + Chicken (+2$) — 7$");
      expect(msg).toContain(lang === "ar" ? "3 صلصات" : "3 dips");
      expect(msg).toContain(lang === "ar" ? "دجاج (+4$)" : "Chicken (+4$)");
      expect(msg).toContain("58$");
      expect(msg).not.toMatch(/::/);
    });
    expect(buildStyledMessage(id, params(lang))).toMatchSnapshot();
  });
  test("custom template", () => {
    const msg = buildStyledMessage("custom", { ...params(lang), customWhatsappTemplate: "New order {{orderType}}\n{{items}}\nTotal {{total}}\n{{noteBlock}}" });
    expect(msg).toContain(lang === "ar" ? "بستولينا + دجاج (+2$) — 7$" : "Pestolina + Chicken (+2$) — 7$");
    expect(msg).toMatchSnapshot();
  });
});
