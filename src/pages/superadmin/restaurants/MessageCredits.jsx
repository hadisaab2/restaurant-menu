/**
 * Superadmin: a restaurant's WhatsApp campaign credits (1 credit = 1 marketing
 * message). Top up after the restaurant pays (Whish, OMT, cash…); a negative
 * number corrects a mistake.
 */
import React, { useCallback, useEffect, useState } from "react";
import { api } from "../../engage/api";
import { getCookie } from "../../../utilities/manageCookies";

const box = { border: "1px solid #e6e8ec", borderRadius: 12, padding: 14, margin: "8px 0 16px", display: "flex", flexDirection: "column", gap: 8 };

export default function MessageCredits({ restaurantId }) {
  const [data, setData] = useState(null);
  const [n, setN] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState(null);
  const token = getCookie("accessToken");

  const load = useCallback(() => {
    api.get(`/admin/credits/${restaurantId}`, { token }).then(setData).catch((e) => setMsg(e.message));
  }, [restaurantId, token]);
  useEffect(() => {
    load();
  }, [load]);

  const add = async () => {
    setMsg(null);
    try {
      const r = await api.post("/admin/credits", { restaurant_id: restaurantId, messages: Number(n), note }, { token });
      setMsg(`Done. Balance: ${r.balance}`);
      setN("");
      setNote("");
      load();
    } catch (e) {
      setMsg(e.message);
    }
  };

  return (
    <div style={box}>
      <strong>WhatsApp campaign credits: {data ? data.balance : "…"}</strong>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input type="number" placeholder="Messages (e.g. 500)" value={n} onChange={(e) => setN(e.target.value)} style={{ padding: 8, borderRadius: 8, border: "1px solid #ccc", width: 170 }} />
        <input placeholder="Note (paid by Whish…)" value={note} onChange={(e) => setNote(e.target.value)} style={{ padding: 8, borderRadius: 8, border: "1px solid #ccc", flex: 1, minWidth: 160 }} />
        <button type="button" onClick={add} disabled={!Number(n)} style={{ padding: "8px 14px", borderRadius: 8, border: 0, background: "#1f2937", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Add credits</button>
      </div>
      {msg && <span style={{ fontSize: 13 }}>{msg}</span>}
      {data && data.history.length > 0 && (
        <div style={{ fontSize: 12.5, color: "#5d6470" }}>
          {data.history.slice(0, 5).map((h) => (
            <div key={h.id}>{new Date(h.created_at).toLocaleDateString("en-GB")} · {h.delta > 0 ? "+" : ""}{h.delta} · {h.reason}{h.note ? ` · ${h.note}` : ""}</div>
          ))}
        </div>
      )}
    </div>
  );
}
