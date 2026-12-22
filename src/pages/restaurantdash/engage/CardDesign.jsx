/**
 * Owner dashboard → Loyalty card → Card design. Live preview on the left
 * (English / Arabic, how many stamps to show); on the right the theme, every
 * colour, layout and font, the card's texts, the stamp icon and an optional
 * background photo. Nothing is saved until "Save design".
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import {
  FaPalette, FaFillDrip, FaFont, FaPenNib, FaStamp, FaImage, FaUpload, FaXmark, FaRotateLeft, FaCheck,
} from "react-icons/fa6";
import { api, ownerToken } from "../../engage/api";
import LoyaltyCard from "../../engage/LoyaltyCard";
import { STAMP_ICONS } from "../../engage/stampIcons";
import {
  FONTS, THEMES, loadCardFonts, resolveStyle, styleForTheme, themeColors, themeOf, defaultTexts,
} from "../../engage/cardThemes";
import { Button, Card, Input, Muted, Notice, Spinner } from "../kit";
import { Choice, ChoiceBtn, ColorField, Colors, Group, Line } from "../../engage/editorUi";

const Editor = styled.div`
  display: grid;
  grid-template-columns: minmax(320px, 460px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  @media (max-width: 1000px) { grid-template-columns: 1fr; }
`;
const PreviewPane = styled.div`
  position: sticky;
  top: 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  @media (max-width: 1000px) { position: static; }
`;
const Stage = styled.div`
  border-radius: 22px;
  padding: 34px 26px;
  background:
    radial-gradient(120% 90% at 0% 0%, #eef0f8 0%, transparent 60%),
    radial-gradient(120% 90% at 100% 100%, #f6efe7 0%, transparent 60%),
    #f7f7fa;
  border: 1px solid #e9ebf1;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;
const StageLabel = styled.div`
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const Seg = styled.div`
  display: inline-flex;
  padding: 3px;
  gap: 3px;
  border-radius: 10px;
  background: #e9ebf3;
  button {
    border: 0;
    background: transparent;
    padding: 6px 12px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 12.5px;
    color: #5d6470;
    cursor: pointer;
  }
  button[aria-pressed="true"] { background: #fff; color: #1e1b4b; box-shadow: 0 1px 3px rgba(16, 24, 40, 0.15); }
`;
const Slider = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
  input { flex: 1; accent-color: var(--accent); }
  b { min-width: 46px; text-align: end; color: var(--ink); font-variant-numeric: tabular-nums; }
`;

const Groups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  padding-bottom: 84px;
`;

const Themes = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 12px;
`;
const ThemeBtn = styled.button`
  border: 2px solid ${(p) => (p.$on ? "var(--accent)" : "transparent")};
  background: ${(p) => (p.$on ? "color-mix(in srgb, var(--accent) 7%, #fff)" : "#f6f7fb")};
  border-radius: 16px;
  padding: 10px 10px 9px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 9px;
  color: var(--ink);
  text-align: start;
  transition: transform 0.15s ease, border-color 0.15s ease;
  &:hover { transform: translateY(-2px); }
  span { display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 700; padding: 0 2px; }
  span svg { width: 12px; height: 12px; color: var(--accent); }
`;


const LayoutPic = styled.span`
  width: 100%;
  aspect-ratio: 1.75;
  border-radius: 8px;
  background: #1a3a2f;
  display: grid;
  gap: 4px;
  padding: 8px;
  box-sizing: border-box;
  grid-template-columns: ${(p) => (p.$split ? "38% 1fr" : "1fr")};
  i { border-radius: 3px; background: rgba(255, 255, 255, 0.85); }
  i:first-child { background: #d3b27a; ${(p) => (p.$split ? "" : "width: 30%; justify-self: center; height: 12px;")} }
  i:last-child { background: repeating-radial-gradient(circle at 6px 6px, #e2d6c8 0 4px, transparent 4.5px 11px); }
`;
const Toggle = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  input { width: 18px; height: 18px; accent-color: var(--accent); }
`;
const Pairs = styled.div`
  display: grid;
  grid-template-columns: 130px 1fr 1fr;
  gap: 10px 12px;
  align-items: center;
  label { font-size: 13px; font-weight: 700; color: var(--muted); }
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;
const Icons = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: 8px;
`;
const IconBtn = styled.button`
  aspect-ratio: 1;
  border-radius: 14px;
  border: 2px solid ${(p) => (p.$on ? "var(--accent)" : "#e9ebf1")};
  background: ${(p) => (p.$on ? p.$bg : "#fff")};
  color: ${(p) => (p.$on ? p.$fg : "var(--ink)")};
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform 0.12s ease;
  &:hover { transform: translateY(-1px); }
  svg { width: 24px; height: 24px; }
  img { width: 60%; height: 60%; object-fit: contain; }
`;
const SaveBar = styled.div`
  position: sticky;
  bottom: 12px;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px 12px 18px;
  border-radius: 16px;
  background: #111827;
  color: #fff;
  box-shadow: 0 18px 40px -18px rgba(15, 23, 42, 0.7);
  font-size: 14px;
  font-weight: 600;
  span { display: flex; align-items: center; gap: 8px; }
  span i { width: 8px; height: 8px; border-radius: 50%; background: ${(p) => (p.$dirty ? "#fbbd56" : "#34d399")}; }
`;

const COLOR_FIELDS = [
  ["bg", "Background"],
  ["bg2", "Second background (gradient)"],
  ["text", "Text"],
  ["lines", "Lines"],
  ["empty", "Empty circle"],
  ["filled", "Stamped circle"],
  ["icon", "Stamp icon"],
  ["reward", "Reward circle"],
  ["reward_text", "Reward text"],
];


const parse = (t) => {
  try {
    return t ? JSON.parse(t) : null;
  } catch (e) {
    return null;
  }
};

export default function CardDesign() {
  const [p, setP] = useState(null);
  const [restaurant, setRestaurant] = useState(null);
  const [st, setSt] = useState(null);
  const [saved, setSaved] = useState("");
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [lang, setLang] = useState("en");
  const [shown, setShown] = useState(null);
  const iconInput = useRef(null);
  const bgInput = useRef(null);

  useEffect(loadCardFonts, []);
  useEffect(() => {
    api
      .get("/owner/program", { token: ownerToken() })
      .then((r) => {
        const brand = r.restaurant && r.restaurant.main_color;
        const style = parse(r.program.card_style) || styleForTheme(themeOf(r.program.card_design), r.program.accent_color || brand);
        setP(r.program);
        setRestaurant(r.restaurant);
        setSt(style);
        setSaved(JSON.stringify([style, r.program.stamp_icon, r.program.stamp_icon_url, r.program.card_bg_url]));
        setShown(Math.max(1, (r.program.stamps_needed || 8) - 2));
      })
      .catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, []);

  const brand = (restaurant && restaurant.main_color) || "#1f2937";
  const needed = (p && Number(p.stamps_needed)) || 8;
  const design = p ? { card_design: st.preset, stamp_icon: p.stamp_icon, stamp_icon_url: p.stamp_icon_url, card_bg_url: p.card_bg_url, style: st } : {};
  const look = useMemo(
    () => (p ? resolveStyle({ design, brandColor: brand, needed, rewardEn: p.reward_en, rewardAr: p.reward_ar }) : null),
    [p, st, brand, needed] // eslint-disable-line react-hooks/exhaustive-deps
  );

  if (!p || !st) return msg ? <Notice $tone="bad">{msg.text}</Notice> : <Spinner />;

  const dirty = JSON.stringify([st, p.stamp_icon, p.stamp_icon_url, p.card_bg_url]) !== saved;
  const setColor = (k, v) => setSt({ ...st, colors: { ...look.colors, ...st.colors, [k]: v } });
  const setText = (k, v) => setSt({ ...st, [k]: v });
  const pickTheme = (t) => {
    const keep = {};
    for (const k of ["title_en", "title_ar", "tagline_en", "tagline_ar", "badge_en", "badge_ar"]) if (st[k]) keep[k] = st[k];
    setSt(styleForTheme(t, brand, keep));
  };
  const defaults = defaultTexts(needed, p.reward_en, p.reward_ar);

  const upload = async (file, kind) => {
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      const form = new FormData();
      form.append("image", file);
      const r = await api.post(`/owner/program/image?kind=${kind}`, form, { token: ownerToken() });
      if (kind === "icon") setP({ ...p, stamp_icon_url: r.image_url });
      else {
        setP({ ...p, card_bg_url: r.image_url });
        if (st.preset !== "photo") pickTheme(themeOf("photo"));
      }
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    } finally {
      setBusy(false);
    }
  };

  const save = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const body = { card_design: st.preset === "custom" ? p.card_design : st.preset, stamp_icon: p.stamp_icon, stamp_icon_url: p.stamp_icon_url, card_bg_url: p.card_bg_url, card_style: st };
      const r = await api.put("/owner/program", body, { token: ownerToken() });
      const style = parse(r.program.card_style) || st;
      setP(r.program);
      setSt(style);
      setSaved(JSON.stringify([style, r.program.stamp_icon, r.program.stamp_icon_url, r.program.card_bg_url]));
      setMsg({ tone: "ok", text: "Saved. Customers see the new card the next time they open it." });
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    } finally {
      setBusy(false);
    }
  };
  const discard = () => {
    const [style, icon, iconUrl, bg] = JSON.parse(saved);
    setSt(style);
    setP({ ...p, stamp_icon: icon, stamp_icon_url: iconUrl, card_bg_url: bg });
    setMsg(null);
  };

  return (
    <Editor>
      <PreviewPane>
        <Stage>
          <StageLabel>
            Live preview
            <Seg>
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
              <button type="button" aria-pressed={lang === "ar"} onClick={() => setLang("ar")}>العربية</button>
            </Seg>
          </StageLabel>
          <LoyaltyCard restaurant={restaurant} design={design} style={look} stamps={shown} needed={needed} holder={lang === "ar" ? "رامي" : "Rami K."} code="GBBX52" lang={lang} />
          <Slider>
            Stamps shown
            <input type="range" min={0} max={needed} value={shown} onChange={(e) => setShown(Number(e.target.value))} />
            <b>{shown} / {needed}</b>
          </Slider>
        </Stage>
        <Muted $small>This is the card customers open on their phone from the QR code or the WhatsApp link.</Muted>
      </PreviewPane>

      <Groups>
        <Group open>
          <summary><i><FaPalette /></i><div>Theme<small>Start from a look, then change anything below</small></div></summary>
          <div>
            <Themes>
              {THEMES.map((t) => {
                const style = { ...resolveStyle({ design: { ...design, style: styleForTheme(t, brand) }, brandColor: brand, needed: 6, rewardEn: p.reward_en, rewardAr: p.reward_ar }), title_en: "Loyalty card", tagline_en: "" };
                return (
                  <ThemeBtn key={t.key} type="button" $on={st.preset === t.key} aria-pressed={st.preset === t.key} onClick={() => pickTheme(t)}>
                    <LoyaltyCard restaurant={restaurant} design={design} style={style} stamps={3} needed={6} />
                    <span>{t.label}{st.preset === t.key && <FaCheck aria-hidden />}</span>
                  </ThemeBtn>
                );
              })}
            </Themes>
          </div>
        </Group>

        <Group open>
          <summary><i><FaFillDrip /></i><div>Colours<small>Every part of the card has its own colour</small></div></summary>
          <div>
            <Colors>
              {COLOR_FIELDS.map(([k, label]) => (
                <ColorField key={k} label={label} optional={k === "bg2"} value={k === "bg2" ? look.colors.bg2 : look.colors[k]} onChange={(v) => setColor(k, v)} />
              ))}
            </Colors>
            <Line>
              <Button type="button" $variant="ghost" onClick={() => setSt({ ...st, colors: themeColors(themeOf(st.preset), brand) })}><FaRotateLeft aria-hidden /> Theme colours</Button>
              <Button type="button" $variant="ghost" onClick={() => setSt({ ...st, colors: themeColors(themeOf("brand"), brand) })}><FaPalette aria-hidden /> Use my menu colour</Button>
            </Line>
          </div>
        </Group>

        <Group open>
          <summary><i><FaFont /></i><div>Layout and font</div></summary>
          <div>
            <Choice $min={170}>
              {[["split", "Logo beside", "Like a printed card"], ["stacked", "Logo on top", "Taller, for many stamps"]].map(([k, label, hint]) => (
                <ChoiceBtn key={k} type="button" $on={st.layout === k} aria-pressed={st.layout === k} onClick={() => setText("layout", k)}>
                  <LayoutPic $split={k === "split"}><i /><i /></LayoutPic>
                  <b>{label}</b>
                  <small>{hint}</small>
                </ChoiceBtn>
              ))}
            </Choice>
            <Choice $min={130}>
              {Object.entries(FONTS).map(([k, f]) => (
                <ChoiceBtn key={k} type="button" $on={st.font === k} aria-pressed={st.font === k} onClick={() => setText("font", k)}>
                  <em style={{ fontFamily: f.family, fontWeight: f.weight }}>Aa أب</em>
                  <b>{f.label}</b>
                </ChoiceBtn>
              ))}
            </Choice>
            <Toggle>
              <input type="checkbox" checked={st.show_lines !== false} onChange={(e) => setText("show_lines", e.target.checked)} />
              Decorative lines (top and bottom)
            </Toggle>
          </div>
        </Group>

        <Group>
          <summary><i><FaPenNib /></i><div>Card text<small>Leave empty to use the default</small></div></summary>
          <div>
            <Pairs>
              <span />
              <Muted $small>English</Muted>
              <Muted $small>Arabic</Muted>
              {[["title", "Title", 30], ["tagline", "Tagline", 80], ["badge", "Reward circle", 10]].map(([k, label, max]) => (
                <React.Fragment key={k}>
                  <label htmlFor={`${k}_en`}>{label}</label>
                  <Input id={`${k}_en`} maxLength={max} value={st[`${k}_en`] || ""} placeholder={defaults[`${k}_en`]} onChange={(e) => setText(`${k}_en`, e.target.value)} />
                  <Input dir="rtl" maxLength={max} value={st[`${k}_ar`] || ""} placeholder={defaults[`${k}_ar`]} onChange={(e) => setText(`${k}_ar`, e.target.value)} aria-label={`${label} Arabic`} />
                </React.Fragment>
              ))}
            </Pairs>
            <Muted $small>The reward circle is the last circle on the card, for example FREE, 50% or 1+1.</Muted>
          </div>
        </Group>

        <Group open>
          <summary><i><FaStamp /></i><div>Stamp icon<small>Drawn inside every stamped circle</small></div></summary>
          <div>
            <Icons>
              {STAMP_ICONS.map(({ key, label, Icon }) => {
                const on = !p.stamp_icon_url && p.stamp_icon === key;
                return (
                  <IconBtn key={key} type="button" title={label} aria-label={label} aria-pressed={on} $on={on} $bg={look.colors.filled} $fg={look.colors.icon} onClick={() => setP({ ...p, stamp_icon: key, stamp_icon_url: null })}>
                    <Icon aria-hidden />
                  </IconBtn>
                );
              })}
              {p.stamp_icon_url && (
                <IconBtn type="button" $on $bg={look.colors.filled} $fg={look.colors.icon} title="Your icon" aria-label="Your icon"><img src={p.stamp_icon_url} alt="" /></IconBtn>
              )}
            </Icons>
            <Line>
              <input ref={iconInput} type="file" accept="image/png,image/webp,image/jpeg" hidden onChange={(e) => upload(e.target.files[0], "icon")} />
              <Button type="button" $variant="ghost" onClick={() => iconInput.current.click()} disabled={busy}><FaUpload aria-hidden /> Upload your own</Button>
              {p.stamp_icon_url && <Button type="button" $variant="ghost" onClick={() => setP({ ...p, stamp_icon_url: null })}><FaXmark aria-hidden /> Remove it</Button>}
              <Muted $small>A PNG with a transparent background works best.</Muted>
            </Line>
          </div>
        </Group>

        <Group open={st.preset === "photo"}>
          <summary><i><FaImage /></i><div>Background photo<small>Used by the "Your photo" theme</small></div></summary>
          <div>
            <Line>
              <input ref={bgInput} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => upload(e.target.files[0], "bg")} />
              <Button type="button" $variant="ghost" onClick={() => bgInput.current.click()} disabled={busy}><FaUpload aria-hidden /> {p.card_bg_url ? "Change photo" : "Upload a photo"}</Button>
              {p.card_bg_url && <Button type="button" $variant="ghost" onClick={() => setP({ ...p, card_bg_url: null })}><FaXmark aria-hidden /> Remove</Button>}
            </Line>
            {st.preset === "photo" && (
              <Slider>
                Darken photo
                <input type="range" min={0} max={0.9} step={0.05} value={st.photo_overlay ?? 0.55} onChange={(e) => setText("photo_overlay", Number(e.target.value))} />
                <b>{Math.round((st.photo_overlay ?? 0.55) * 100)}%</b>
              </Slider>
            )}
          </div>
        </Group>

        {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
        <SaveBar $dirty={dirty}>
          <span><i />{dirty ? "Unsaved changes" : "All changes saved"}</span>
          <Line>
            {dirty && <Button type="button" $variant="ghost" onClick={discard} disabled={busy}>Discard</Button>}
            <Button type="button" onClick={save} disabled={busy || !dirty} style={{ background: "#fff", color: "#111827" }}>Save design</Button>
          </Line>
        </SaveBar>
      </Groups>
    </Editor>
  );
}
