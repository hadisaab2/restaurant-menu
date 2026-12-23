/**
 * Delivery area choice for the cart wizard. Loads the branch's own areas and
 * fees (Settings → Delivery Areas); renders nothing when the branch has none,
 * so delivery works as before. Prices are shown the way the menu shows them.
 * Reports the list (onZones) so the wizard can require a choice, and the pick
 * (onPick) with { id, name, fee }.
 */
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useGetBranch } from "../../apis/branches/getBranch";
import { convertPrice } from "../../utilities/convertPrice";

const T = {
  en: { title: "Delivery area", hint: "Choose your area to see the delivery fee.", search: "Search your area", none: "No area matches", free: "Free" },
  ar: { title: "منطقة التوصيل", hint: "اختر منطقتك لمعرفة كلفة التوصيل.", search: "ابحث عن منطقتك", none: "لا توجد منطقة بهذا الاسم", free: "مجاناً" },
};

export const zoneName = (zone, lang) => (lang === "ar" ? zone.ar_name || zone.en_name : zone.en_name || zone.ar_name);

export default function DeliveryAreaPicker({ branchId, selected, onPick, onZones, lang = "en", currencySymbol, error }) {
  const t = T[lang === "ar" ? "ar" : "en"];
  const { response, isLoading } = useGetBranch({ branch_id: branchId, onSuccess: () => {} });
  const zones = useMemo(() => (response && response.data && response.data.delivery_zones) || [], [response]);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (isLoading) return;
    onZones(zones);
    // A pick from another branch's list doesn't carry over.
    if (selected && !zones.some((z) => z.id === selected.id)) onPick(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, zones]);

  if (isLoading || !zones.length) return null;

  const needle = q.trim().toLowerCase();
  const shown = needle
    ? zones.filter((z) => `${z.en_name} ${z.ar_name || ""}`.toLowerCase().includes(needle))
    : zones;

  return (
    <Wrap>
      <Title id="delivery-area-title">{t.title}</Title>
      <Hint>{t.hint}</Hint>
      {zones.length > 8 && (
        <Search type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} />
      )}
      <List role="radiogroup" aria-labelledby="delivery-area-title" $error={!!error}>
        {shown.map((z) => {
          const on = selected && selected.id === z.id;
          return (
            <Item
              key={z.id}
              type="button"
              role="radio"
              aria-checked={!!on}
              onClick={() => onPick({ id: z.id, name: zoneName(z, lang), en_name: z.en_name, fee: Number(z.fee) || 0 })}
            >
              <Dot aria-hidden />
              <Name>{zoneName(z, lang)}</Name>
              <Fee>{Number(z.fee) > 0 ? convertPrice(Number(z.fee), currencySymbol) : t.free}</Fee>
            </Item>
          );
        })}
        {!shown.length && <Empty>{t.none}</Empty>}
      </List>
    </Wrap>
  );
}

const brandOf = (p) => p.theme.mainColor || p.theme.maincolor || "#007bff";
const textOf = (p) => p.theme.popupTextColor || "#00112b";

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;
const Title = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: ${textOf};
`;
const Hint = styled.p`
  margin: -4px 0 2px;
  font-size: 13px;
  color: color-mix(in srgb, ${textOf} 70%, transparent);
`;
const Search = styled.input`
  width: 100%;
  box-sizing: border-box;
  min-height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid color-mix(in srgb, ${textOf} 14%, transparent);
  background: ${(p) => p.theme.categoryUnActive || "#ffffff"};
  color: ${textOf};
  font: inherit;
  font-size: 14px;
  &:focus { outline: none; border-color: ${brandOf}; box-shadow: 0 0 0 3px color-mix(in srgb, ${brandOf} 18%, transparent); }
`;
const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 290px;
  overflow-y: auto;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${textOf} 4%, transparent);
  border: 1px solid ${(p) => (p.$error ? "#ff4444" : `color-mix(in srgb, ${textOf(p)} 8%, transparent)`)};
  overscroll-behavior: contain;
`;
const Dot = styled.span`
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, ${textOf} 30%, transparent);
  transition: border-color .15s, box-shadow .15s;
`;
const Name = styled.span`
  flex: 1;
  min-width: 0;
  text-align: start;
  overflow-wrap: anywhere;
`;
const Fee = styled.span`
  flex: none;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${textOf};
`;
const Item = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 46px;
  padding: 8px 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${textOf} 85%, transparent);
  font: inherit;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color .15s, box-shadow .15s;
  &:hover { background: color-mix(in srgb, ${textOf} 5%, transparent); }
  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${(p) => p.theme.categoryUnActive || "#ffffff"});
    color: ${textOf};
    box-shadow: 0 1px 3px rgba(0, 0, 0, .08), 0 0 0 1.5px ${brandOf};
  }
  &[aria-checked="true"] ${Dot} { border-color: ${brandOf}; box-shadow: inset 0 0 0 3.5px ${(p) => p.theme.categoryUnActive || "#ffffff"}, inset 0 0 0 10px ${brandOf}; }
  &[aria-checked="true"] ${Fee} { color: ${brandOf}; }
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${brandOf}; outline-offset: 1px; }
`;
const Empty = styled.div`
  padding: 14px;
  text-align: center;
  font-size: 13.5px;
  color: color-mix(in srgb, ${textOf} 60%, transparent);
`;
