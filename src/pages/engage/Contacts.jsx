/**
 * Footer for the customer pages: menu link, social media (Settings → Social
 * media) and the branch's WhatsApp, phone and map.
 */
import React from "react";
import styled from "styled-components";
import { FaInstagram, FaTiktok, FaFacebookF, FaWhatsapp, FaPhone, FaLocationDot, FaXTwitter, FaYoutube, FaSnapchat, FaGlobe, FaUtensils } from "react-icons/fa6";

const SOCIAL = {
  instagram: { Icon: FaInstagram, label: "Instagram" },
  tiktok: { Icon: FaTiktok, label: "TikTok" },
  facebook: { Icon: FaFacebookF, label: "Facebook" },
  whatsapp: { Icon: FaWhatsapp, label: "WhatsApp" },
  twitter: { Icon: FaXTwitter, label: "X" },
  x: { Icon: FaXTwitter, label: "X" },
  youtube: { Icon: FaYoutube, label: "YouTube" },
  snapchat: { Icon: FaSnapchat, label: "Snapchat" },
};

/** "03 123 456" → "9613123456"; "+961 3 123456" → "9613123456". */
const waDigits = (raw) => {
  const s = String(raw || "").trim();
  let d = s.replace(/\D/g, "");
  if (!d) return null;
  if (s.startsWith("+") || d.startsWith("961")) return d;
  if (d.startsWith("00")) return d.slice(2);
  if (d.startsWith("0")) d = d.slice(1);
  return d.length <= 8 ? `961${d}` : d;
};

/** Social links are stored as usernames or full links; make them links. */
const hrefOf = (platform, link) => {
  const v = String(link || "").trim();
  if (/^https?:\/\//i.test(v)) return v;
  if (platform === "whatsapp") return waDigits(v) ? `https://wa.me/${waDigits(v)}` : null;
  const handle = v.replace(/^@/, "");
  if (!handle) return null;
  if (platform === "instagram") return `https://instagram.com/${handle}`;
  if (platform === "tiktok") return `https://www.tiktok.com/@${handle}`;
  if (platform === "facebook") return `https://facebook.com/${handle}`;
  return /\./.test(handle) ? `https://${handle}` : null;
};

const Wrap = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 6px 0 4px;
`;
const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
`;
const Round = styled.a`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #fff;
  color: var(--ink);
  border: 1px solid var(--line);
  box-shadow: 0 4px 12px -8px rgba(0, 0, 0, 0.35);
  transition: transform 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  svg { width: 19px; height: 19px; }
  &:hover { transform: translateY(-2px); color: var(--brand); border-color: var(--brand); }
  &:focus-visible { outline: 3px solid color-mix(in srgb, var(--brand) 40%, transparent); outline-offset: 2px; }
`;
const MenuBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  background: var(--brand);
  color: #fff;
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;
  box-shadow: 0 8px 18px -10px rgba(0, 0, 0, 0.5);
  svg { width: 15px; height: 15px; }
`;
const Small = styled.div`
  font-size: 12px;
  color: var(--muted);
  a { color: inherit; }
`;

export default function Contacts({ contacts, lang, menuUrl = "/", showMenu = true }) {
  const ar = lang === "ar";
  const social = ((contacts && contacts.social) || [])
    .map((s) => ({ ...s, meta: SOCIAL[s.platform] || { Icon: FaGlobe, label: s.platform }, href: hrefOf(s.platform, s.link) }))
    .filter((s) => s.href);
  const branch = ((contacts && contacts.branches) || [])[0];
  const hasWa = social.some((s) => s.platform === "whatsapp");
  const extra = [];
  if (branch && branch.whatsapp && !hasWa && waDigits(branch.whatsapp)) extra.push({ key: "wa", href: `https://wa.me/${waDigits(branch.whatsapp)}`, Icon: FaWhatsapp, label: "WhatsApp" });
  if (branch && branch.phone) extra.push({ key: "tel", href: `tel:${String(branch.phone).replace(/[^\d+]/g, "")}`, Icon: FaPhone, label: ar ? "اتصل بنا" : "Call us" });
  if (branch && branch.map) extra.push({ key: "map", href: branch.map, Icon: FaLocationDot, label: ar ? "الموقع" : "Location" });

  return (
    <Wrap>
      {showMenu && (
        <MenuBtn href={menuUrl}>
          <FaUtensils aria-hidden /> {ar ? "شوف المنيو" : "See our menu"}
        </MenuBtn>
      )}
      {(social.length > 0 || extra.length > 0) && (
        <Row>
          {social.map(({ platform, href, meta: { Icon, label } }) => (
            <Round key={platform + href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
              <Icon aria-hidden />
            </Round>
          ))}
          {extra.map(({ key, href, Icon, label }) => (
            <Round key={key} href={href} target={key === "tel" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={label} title={label}>
              <Icon aria-hidden />
            </Round>
          ))}
        </Row>
      )}
      <Small>
        Powered by <a href="https://www.menugic.com" target="_blank" rel="noopener noreferrer">Menugic</a>
      </Small>
    </Wrap>
  );
}
