/**
 * Delivery areas: each branch's own list of areas with a delivery fee, in the
 * menu's currency. Customers ordering Delivery pick their area and the fee is
 * added to the total. A branch with no areas works as before (no fee).
 * The owner can type rows, pick names from the Lebanon list, or paste a whole
 * price list ("Kleiat 1.70" per line).
 */
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { FaPlus, FaTrash, FaPaste, FaArrowUp, FaArrowDown, FaTruckFast } from "react-icons/fa6";
import { useGetBranches } from "../../../../apis/branches/getBranches";
import { adminGet, adminSend, Button, Card, Muted, Notice, Select, Spinner, TextArea, CURRENCY } from "../../kit";
import { lebanonData } from "../branches/addbranch/Location/lebanondata";

const AR = /[؀-ۿ]/;
const blank = () => ({ key: Math.random().toString(36).slice(2), en_name: "", ar_name: "", fee: "" });

/** "Rayfoun - ريفون" → { en, ar } */
const splitName = (s) => {
  const [en, ...rest] = String(s).split(" - ");
  return { en: en.trim(), ar: rest.join(" - ").trim() };
};

/** All Lebanese areas once, for suggestions: [{ en, ar, label }]. */
let AREAS = null;
const areas = () => {
  if (!AREAS) {
    const seen = new Set();
    AREAS = [];
    lebanonData.forEach((g) => g.Districts.forEach((d) => (d.Cities || []).forEach((c) => {
      const { en, ar } = splitName(c.region_name);
      if (!en || seen.has(c.region_name)) return;
      seen.add(c.region_name);
      AREAS.push({ en, ar, label: c.region_name });
    })));
  }
  return AREAS;
};

/**
 * One area per line, fee last: "Kleiat 1.70", "Rayfoun, $1.70", "Faraya - فاريا 7.8",
 * "Kleiat | Kleiat | 150,000 L.L | $1.70" (the last number wins). Thousands commas ok.
 */
export const parsePasted = (text) => {
  const rows = [];
  const skipped = [];
  String(text || "").split(/\r?\n/).forEach((raw) => {
    const line = raw.trim();
    if (!line) return;
    const nums = [...line.matchAll(/\d[\d,]*(?:\.\d+)?/g)];
    if (!nums.length) return skipped.push(line);
    const last = nums[nums.length - 1];
    const fee = Number(last[0].replace(/,/g, ""));
    const name = line.slice(0, nums[0].index).replace(/[|,;:$\t]+/g, " ").replace(/\s+-\s*$/, "").replace(/\s+/g, " ").trim();
    if (!name || !Number.isFinite(fee)) return skipped.push(line);
    const parts = name.split(/\s+-\s+/);
    let en = parts[0];
    let ar = parts.slice(1).join(" - ");
    if (!ar && AR.test(en)) {
      ar = en;
      en = "";
    }
    const known = areas().find((a) => a.en.toLowerCase() === (en || "").toLowerCase());
    rows.push({ ...blank(), en_name: en || ar, ar_name: ar || (known ? known.ar : ""), fee: String(fee) });
  });
  return { rows, skipped };
};

export default function DeliveryAreas({ userInformation }) {
  const restaurantId = userInformation && userInformation.restaurant_id;
  const { response, isLoading: branchesLoading } = useGetBranches({ restaurant_id: restaurantId, onSuccess: () => {} });
  const branches = useMemo(() => (response && response.data) || [], [response]);
  const [branchId, setBranchId] = useState(null);
  const [rows, setRows] = useState([]);
  const [saved, setSaved] = useState("[]");
  const [currency, setCurrency] = useState("dollar");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [pasteNote, setPasteNote] = useState("");

  useEffect(() => {
    if (!branchId && branches.length) setBranchId(branches[0].id);
  }, [branches, branchId]);

  useEffect(() => {
    if (!branchId) return;
    let live = true;
    setLoading(true);
    setError("");
    setDone("");
    adminGet(`/branches/${branchId}/delivery-zones`)
      .then((d) => {
        if (!live) return;
        const list = (d.zones || []).map((z) => toRow(z, d.currency));
        setRows(list);
        setSaved(JSON.stringify(list.map(strip)));
        setCurrency(d.currency || "dollar");
      })
      .catch((e) => live && setError(e.message))
      .finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [branchId]);

  const cur = CURRENCY[currency] || CURRENCY.dollar;
  const dirty = JSON.stringify(rows.map(strip)) !== saved;

  const update = (key, patch) => {
    setDone("");
    setRows((list) => list.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  };
  const pickName = (key, value) => {
    const hit = areas().find((a) => a.label === value);
    update(key, hit ? { en_name: hit.en, ar_name: hit.ar } : { en_name: value });
  };
  const move = (i, d) => setRows((list) => {
    const next = list.slice();
    const j = i + d;
    if (j < 0 || j >= next.length) return list;
    [next[i], next[j]] = [next[j], next[i]];
    return next;
  });

  const applyPaste = (mode) => {
    const { rows: got, skipped } = parsePasted(pasteText);
    if (!got.length) {
      setPasteNote("No lines with an area and a price were found. Use one area per line, price last, e.g. \"Kleiat 1.70\".");
      return;
    }
    setRows((list) => {
      if (mode === "replace") return got;
      const names = new Set(list.map((r) => r.en_name.trim().toLowerCase()));
      const merged = list.map((r) => {
        const same = got.find((g) => g.en_name.trim().toLowerCase() === r.en_name.trim().toLowerCase());
        return same ? { ...r, fee: same.fee, ar_name: r.ar_name || same.ar_name } : r;
      });
      return merged.concat(got.filter((g) => !names.has(g.en_name.trim().toLowerCase())));
    });
    setPasteText("");
    setPasteOpen(false);
    setPasteNote(skipped.length ? `${got.length} areas added. Skipped ${skipped.length} line(s) without a price: ${skipped.slice(0, 3).join(" · ")}` : `${got.length} areas added. Check them, then save.`);
    setDone("");
  };

  const save = async () => {
    setError("");
    setDone("");
    const zones = rows
      .filter((r) => r.en_name.trim() || r.ar_name.trim() || String(r.fee).trim())
      .map((r) => ({ en_name: r.en_name.trim(), ar_name: r.ar_name.trim(), fee: String(r.fee).replace(/,/g, "").trim() }));
    const bad = zones.find((z) => !(z.en_name || z.ar_name) || z.fee === "" || !(Number(z.fee) >= 0));
    if (bad) {
      setError(`Every area needs a name and a price${bad.en_name ? ` (check "${bad.en_name}")` : ""}.`);
      return;
    }
    setSaving(true);
    try {
      const d = await adminSend("put", `/branches/${branchId}/delivery-zones`, { zones });
      const list = (d.zones || []).map((z) => toRow(z, d.currency));
      setRows(list);
      setSaved(JSON.stringify(list.map(strip)));
      setDone(list.length ? `Saved. Customers ordering delivery from this branch now choose from ${list.length} area${list.length === 1 ? "" : "s"}.` : "Saved. This branch has no delivery areas, so no fee is added.");
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (branchesLoading) return <Root><Spinner /></Root>;

  return (
    <Root>
      <datalist id="lb-areas">
        {areas().map((a) => <option key={a.label} value={a.label} />)}
      </datalist>
      <Head>
        <HeadIcon aria-hidden><FaTruckFast /></HeadIcon>
        <div>
          <Title>Delivery areas</Title>
          <Muted>Customers ordering delivery pick their area, and its fee is added to the order total, the WhatsApp message and the receipt. Prices are in your menu currency ({cur.symbol}).</Muted>
        </div>
      </Head>

      {!branches.length ? (
        <Notice $tone="warn">Add a branch first (Settings → Branches), then set the areas it delivers to.</Notice>
      ) : (
        <Card>
          <Toolbar>
            {branches.length > 1 ? (
              <BranchPick>
                <span>Branch</span>
                <Select value={branchId || ""} onChange={(e) => setBranchId(Number(e.target.value))} aria-label="Branch">
                  {branches.map((b) => <option key={b.id} value={b.id}>{b.name || `Branch #${b.id}`}</option>)}
                </Select>
              </BranchPick>
            ) : (
              <Muted>{branches[0].name || "Your branch"} · {rows.length} area{rows.length === 1 ? "" : "s"}</Muted>
            )}
            <Spacer />
            <Button $variant="ghost" type="button" onClick={() => { setPasteOpen((v) => !v); setPasteNote(""); }}><FaPaste /> Paste a price list</Button>
            <Button $variant="ghost" type="button" onClick={() => setRows((l) => l.concat(blank()))}><FaPlus /> Add area</Button>
          </Toolbar>

          {pasteOpen && (
            <PasteBox>
              <Muted $small>One area per line with its price last, for example <code>Kleiat 1.70</code> or <code>Faraya - فاريا, 7.80</code>. If a line has more than one price (L.L. and $), the last one is used.</Muted>
              <TextArea rows={7} value={pasteText} onChange={(e) => setPasteText(e.target.value)} placeholder={"Kleiat 1.70\nRayfoun 1.70\nAachkout 2.80"} aria-label="Price list" />
              <Row>
                <Button type="button" onClick={() => applyPaste("add")} disabled={!pasteText.trim()}>Add to the list</Button>
                {rows.length > 0 && <Button $variant="ghost" type="button" onClick={() => applyPaste("replace")} disabled={!pasteText.trim()}>Replace the list</Button>}
                <Button $variant="link" type="button" onClick={() => setPasteOpen(false)}>Cancel</Button>
              </Row>
            </PasteBox>
          )}
          {pasteNote && <Notice>{pasteNote}</Notice>}

          {loading ? <Spinner /> : rows.length === 0 ? (
            <Empty>
              <strong>No delivery areas yet</strong>
              <Muted>Delivery works as before, with no fee. Add the areas you deliver to, or paste your price list.</Muted>
            </Empty>
          ) : (
            <TableWrap>
              <Table>
                <thead>
                  <tr>
                    <th aria-label="Order" />
                    <th>Area (English)</th>
                    <th>Area (Arabic)</th>
                    <th className="fee">Delivery fee</th>
                    <th aria-label="Remove" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.key}>
                      <td className="order">
                        <IconBtn type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><FaArrowUp /></IconBtn>
                        <IconBtn type="button" onClick={() => move(i, 1)} disabled={i === rows.length - 1} aria-label="Move down"><FaArrowDown /></IconBtn>
                      </td>
                      <td><Cell list="lb-areas" value={r.en_name} onChange={(e) => pickName(r.key, e.target.value)} placeholder="e.g. Kleiat" aria-label="Area in English" /></td>
                      <td><Cell dir="rtl" value={r.ar_name} onChange={(e) => update(r.key, { ar_name: e.target.value })} placeholder="مثلاً كليعات" aria-label="Area in Arabic" /></td>
                      <td className="fee">
                        <Money $before={cur.before}>
                          <span>{cur.symbol}</span>
                          <Cell inputMode="decimal" value={r.fee} onChange={(e) => update(r.key, { fee: e.target.value.replace(/[^\d.,]/g, "") })} placeholder="0" aria-label="Delivery fee" />
                        </Money>
                      </td>
                      <td><IconBtn type="button" $danger onClick={() => setRows((l) => l.filter((x) => x.key !== r.key))} aria-label={`Remove ${r.en_name || "area"}`}><FaTrash /></IconBtn></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </TableWrap>
          )}

          {error && <Notice $tone="bad">{error}</Notice>}
          {done && <Notice $tone="ok">{done}</Notice>}
          <SaveBar>
            <Muted $small>{dirty ? "You have unsaved changes." : "The list customers see is up to date."}</Muted>
            <Button type="button" onClick={save} disabled={!dirty || saving || loading}>{saving ? "Saving…" : "Save areas"}</Button>
          </SaveBar>
        </Card>
      )}
    </Root>
  );
}

/** Saved area → editor row; dollar fees with cents (1.70), like the menu. */
const toRow = (z, currency) => {
  const c = CURRENCY[currency] || CURRENCY.dollar;
  const fee = Number(z.fee) || 0;
  return { key: String(z.id), en_name: z.en_name, ar_name: z.ar_name || "", fee: c.decimals && fee % 1 ? fee.toFixed(c.decimals) : String(fee) };
};

const strip = (r) => ({ en_name: r.en_name.trim(), ar_name: (r.ar_name || "").trim(), fee: String(r.fee).trim() });

const Root = styled.div`
  --brand: #4f46e5;
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  --accent: #4f46e5;
  color: var(--ink);
  font-family: system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 980px;
  padding: 8px 0 40px;
  code { background: var(--soft); border-radius: 6px; padding: 1px 6px; font-size: 12.5px; }
`;
const Head = styled.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
`;
const HeadIcon = styled.span`
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #eef0ff;
  color: var(--brand);
  svg { width: 20px; height: 20px; }
`;
const Title = styled.h2`
  margin: 2px 0 4px;
  font-size: 20px;
  font-weight: 800;
`;
const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;
const Spacer = styled.div`flex: 1;`;
const BranchPick = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 14px;
  select { min-height: 42px; min-width: 200px; }
`;
const Row = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
`;
const PasteBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: 14px;
  background: var(--soft);
  textarea { font-size: 15px; }
`;
const Empty = styled.div`
  border: 1.5px dashed var(--line);
  border-radius: 14px;
  padding: 28px 18px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
const TableWrap = styled.div`
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 14px;
`;
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 620px;
  th {
    text-align: start;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .04em;
    text-transform: uppercase;
    color: var(--muted);
    background: #fafbfc;
    padding: 10px 8px;
    border-bottom: 1px solid var(--line);
  }
  td { padding: 6px 8px; border-bottom: 1px solid var(--line); vertical-align: middle; }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover td { background: #fcfcfe; }
  .order { width: 64px; white-space: nowrap; }
  .fee { width: 170px; }
`;
const Cell = styled.input`
  width: 100%;
  box-sizing: border-box;
  min-height: 40px;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 0 10px;
  font-size: 15px;
  background: transparent;
  color: var(--ink);
  &:hover { border-color: var(--line); }
  &:focus { outline: none; border-color: var(--brand); background: #fff; box-shadow: 0 0 0 3px rgba(79, 70, 229, .12); }
`;
const Money = styled.div`
  display: flex;
  align-items: center;
  flex-direction: ${(p) => (p.$before ? "row" : "row-reverse")};
  gap: 4px;
  span { color: var(--muted); font-weight: 700; font-size: 14px; white-space: nowrap; }
  input { font-variant-numeric: tabular-nums; text-align: end; }
`;
const IconBtn = styled.button`
  border: 0;
  background: transparent;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  color: ${(p) => (p.$danger ? "var(--bad)" : "var(--muted)")};
  svg { width: 13px; height: 13px; }
  &:hover:not(:disabled) { background: ${(p) => (p.$danger ? "#fdecea" : "var(--soft)")}; }
  &:disabled { opacity: .3; cursor: default; }
  &:focus-visible { outline: 2px solid var(--brand); }
`;
const SaveBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 4px;
`;
