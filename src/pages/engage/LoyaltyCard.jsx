/**
 * The loyalty card, laid out like a printed stamp card: logo on one side,
 * title, stamp circles and tagline on the other, the holder's name with a rule
 * line at the bottom. Every colour, text, the font and the layout come from
 * resolveStyle() (theme + the owner's own settings). Sizes use container
 * units, so the card keeps its proportions at any width, like an image.
 */
import React, { useEffect } from "react";
import styled, { css, keyframes } from "styled-components";
import { FaCheck } from "react-icons/fa6";
import { iconFor } from "./stampIcons";
import { FONTS, loadCardFonts, resolveStyle, rgba } from "./cardThemes";

const PAPER = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.25  0 0 0 0 0.17  0 0 0 0 0.08  0 0 0 0.2 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
)}")`;

/** Columns that keep rows full: 6 → 3×2, 8 → 4×2, 10 → 5×2, 12 → 6×2. */
const colsFor = (n) => (n <= 4 ? n : n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : 6);

const pop = keyframes`
  0% { transform: scale(.3); opacity: 0; }
  65% { transform: scale(1.12); opacity: 1; }
  100% { transform: scale(1); }
`;

const Outer = styled.div`
  container-type: inline-size;
  width: 100%;
`;

const Face = styled.div`
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  width: 100%;
  ${(p) => (p.$split ? "aspect-ratio: 1.75;" : "")}
  border-radius: 4.2cqw;
  padding: 5.4cqw 6cqw 4.8cqw;
  display: flex;
  flex-direction: column;
  gap: ${(p) => (p.$split ? "0" : "3.2cqw")};
  overflow: hidden;
  color: ${(p) => p.$c.text};
  background: ${(p) => p.$bg};
  box-shadow: 0 2.6cqw 6cqw -3cqw rgba(10, 12, 20, 0.5), 0 0.3cqw 0.8cqw rgba(10, 12, 20, 0.1);
  font-family: ${(p) => p.$font.family};
  ${(p) => p.$texture && css`
    &::before { content: ""; position: absolute; inset: 0; background: ${PAPER}; z-index: -1; pointer-events: none; }
  `}
`;

const Rule = styled.div`
  height: max(1.5px, 0.45cqw);
  background: ${(p) => p.$c.lines};
  border-radius: 1cqw;
  flex: ${(p) => (p.$grow ? "1" : "none")};
  min-width: 6cqw;
`;

const Body = styled.div`
  flex: 1;
  min-height: 0;
  display: ${(p) => (p.$split ? "grid" : "flex")};
  ${(p) => (p.$split
    ? "grid-template-columns: 40% 1fr; align-items: center; gap: 4cqw;"
    : "flex-direction: column; align-items: center; gap: 3.4cqw;")}
`;

const LogoSide = styled.div`
  display: grid;
  place-items: center;
  min-width: 0;
  height: 100%;
  img {
    max-width: ${(p) => (p.$split ? "100%" : "56%")};
    max-height: ${(p) => (p.$split ? "26cqw" : "20cqw")};
    object-fit: contain;
    display: block;
  }
`;
const NameMark = styled.div`
  font-size: 6cqw;
  font-weight: ${(p) => p.$font.weight};
  line-height: 1.05;
  text-align: center;
  overflow-wrap: anywhere;
`;

const Right = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2.4cqw;
  min-width: 0;
`;
const Title = styled.div`
  font-size: ${(p) => (p.$split ? "5.6cqw" : "7cqw")};
  font-weight: ${(p) => p.$font.weight};
  letter-spacing: ${(p) => (p.$ar ? "0" : p.$font.spacing)};
  text-transform: ${(p) => (p.$ar ? "none" : "uppercase")};
  line-height: 1;
  text-align: center;
  white-space: nowrap;
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$cols}, ${(p) => p.$size}cqw);
  gap: ${(p) => p.$gap}cqw;
  justify-content: center;
`;
const Slot = styled.div`
  width: ${(p) => p.$size}cqw;
  height: ${(p) => p.$size}cqw;
  border-radius: 50%;
  display: grid;
  place-items: center;
  position: relative;
  background: ${(p) => (p.$reward ? p.$c.reward : p.$on ? p.$c.filled : p.$c.empty)};
  color: ${(p) => (p.$reward ? p.$c.reward_text : p.$c.icon)};
  box-shadow: ${(p) => (p.$on && p.$glow ? `0 0 0 0.3cqw ${rgba(p.$reward ? p.$c.reward : p.$c.filled, 0.5)}, 0 0 2.4cqw ${rgba(p.$reward ? p.$c.reward : p.$c.filled, 0.7)}` : "none")};
  svg, img { width: 58%; height: 58%; object-fit: contain; }
  ${(p) => p.$animate && css`
    animation: ${pop} 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  `}
`;
const Badge = styled.span`
  /* Long badges (FREE, 50%, مجاناً) shrink to stay inside the circle. */
  font-size: ${(p) => p.$size * (p.$len > 4 ? 0.2 : p.$len > 3 ? 0.23 : 0.27)}cqw;
  font-weight: ${(p) => p.$font.weight};
  letter-spacing: -0.01em;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
`;
const Done = styled.span`
  position: absolute;
  inset-inline-end: -0.4cqw;
  top: -0.4cqw;
  width: 34%;
  height: 34%;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${(p) => p.$c.text};
  color: ${(p) => p.$c.bg};
  svg { width: 60% !important; height: 60% !important; }
`;
const Tagline = styled.div`
  font-size: ${(p) => (p.$split ? "2.5cqw" : "3.2cqw")};
  font-weight: ${(p) => Math.min(700, p.$font.weight)};
  letter-spacing: ${(p) => (p.$ar ? "0" : "0.05em")};
  text-transform: ${(p) => (p.$ar ? "none" : "uppercase")};
  text-align: center;
  line-height: 1.25;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
const Bottom = styled.div`
  display: flex;
  align-items: center;
  gap: 3cqw;
  min-height: 3cqw;
  margin-top: ${(p) => (p.$split ? "2.6cqw" : "0")};
`;
const Holder = styled.div`
  font-size: 3cqw;
  font-weight: ${(p) => p.$font.weight};
  letter-spacing: ${(p) => (p.$ar ? "0" : "0.07em")};
  text-transform: ${(p) => (p.$ar ? "none" : "uppercase")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 62%;
  font-variant-numeric: tabular-nums;
`;

/**
 * restaurant: { display_name, logo_url, main_color }
 * design: { card_design, stamp_icon, stamp_icon_url, accent_color, card_bg_url, style }
 * holder / code: shown at the bottom ("RAMI K. · GBBX52").
 * style: an already resolved style (the dashboard editor passes its draft).
 */
export default function LoyaltyCard({
  restaurant, design = {}, stamps = 0, needed = 8, holder, code, rewardEn = "", rewardAr = "", lang = "en", animateLast = false, labels = {}, style: forced,
}) {
  useEffect(loadCardFonts, []);
  const n = Math.max(1, Math.min(50, Number(needed) || 8));
  const have = Math.max(0, Math.min(n, Number(stamps) || 0));
  const s = forced || resolveStyle({ design, brandColor: restaurant && restaurant.main_color, needed: n, rewardEn, rewardAr });
  const c = s.colors;
  const font = FONTS[s.font] || FONTS.fredoka;
  const ar = lang === "ar";
  const split = s.layout === "split" && n <= 10;
  const cols = colsFor(n);
  const size = split ? (cols <= 4 ? 10.4 : 8.8) : cols <= 4 ? 13 : cols === 5 ? 11.6 : 10.2;
  const gap = split ? (cols <= 4 ? 1.8 : 1.4) : 2.2;
  const Icon = iconFor(design.stamp_icon);
  const art = design.stamp_icon_url ? <img src={design.stamp_icon_url} alt="" /> : <Icon aria-hidden />;
  const bg = [
    s.photo ? `linear-gradient(${rgba("#000000", s.overlay)}, ${rgba("#000000", s.overlay)}), url("${s.photo}") center/cover` : null,
    c.bg2 ? `linear-gradient(135deg, ${c.bg} 0%, ${c.bg2} 100%)` : c.bg,
  ].filter(Boolean).join(", ");
  const title = ar ? s.title_ar : s.title_en;
  const tagline = ar ? s.tagline_ar : s.tagline_en;
  const badge = ar ? s.badge_ar : s.badge_en;
  const bottomText = [holder, code].filter(Boolean).join(" · ");

  return (
    <Outer>
      <Face $split={split} $c={c} $bg={bg} $font={font} $texture={s.texture} dir={ar ? "rtl" : "ltr"} role="group" aria-label={labels.aria || `${have} / ${n}`}>
        {s.showLines && <Rule $c={c} style={{ marginBottom: split ? "3.2cqw" : 0 }} />}
        <Body $split={split}>
          <LogoSide $split={split}>
            {restaurant && restaurant.logo_url ? <img src={restaurant.logo_url} alt={restaurant.display_name || ""} /> : <NameMark $font={font}>{restaurant ? restaurant.display_name : ""}</NameMark>}
          </LogoSide>
          <Right>
            {title && <Title $split={split} $font={font} $ar={ar}>{title}</Title>}
            <Grid $cols={cols} $size={size} $gap={gap}>
              {Array.from({ length: n }, (_, i) => {
                const on = i < have;
                const reward = i === n - 1;
                return (
                  <Slot key={i} $on={on} $reward={reward} $c={c} $size={size} $glow={s.glow} $animate={animateLast && on && i === have - 1}>
                    {reward ? <Badge $size={size} $font={font} $len={(badge || "★").length}>{badge || "★"}</Badge> : on ? art : null}
                    {reward && on && <Done $c={c}><FaCheck aria-hidden /></Done>}
                  </Slot>
                );
              })}
            </Grid>
            {tagline && <Tagline $split={split} $font={font} $ar={ar}>{tagline}</Tagline>}
          </Right>
        </Body>
        <Bottom $split={split}>
          {bottomText && <Holder $font={font} $ar={ar} dir="auto">{bottomText}</Holder>}
          {s.showLines && <Rule $c={c} $grow />}
        </Bottom>
      </Face>
    </Outer>
  );
}
