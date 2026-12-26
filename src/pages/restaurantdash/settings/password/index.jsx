import React, { useState } from "react";
import axios from "axios";
import { LoadingButton } from "@mui/lab";
import { OWNER_CHANGE_PASSWORD_URL } from "../../../../apis/URLs";
import { jwtDecode } from "jwt-decode";
import { getCookie, setCookie, isOwnerSession } from "../../../../utilities/manageCookies";
import { PASSWORD_TEXTS, MIN_OWNER_PASSWORD_LENGTH, initialLang, changeErrorText, checkNewPassword } from "./texts";
import { Container, HeaderRow, HeaderBlock, Title, Subtitle, LangButton, Field, Input, Hint, Message, Actions } from "./styles";

const EMPTY = { current: "", next: "", confirm: "" };

const readUserInfo = () => {
  try {
    return JSON.parse(getCookie("userInfo") || "{}");
  } catch (e) {
    return {};
  }
};

// The answer carries a fresh login signed after the change; storing it keeps
// this browser signed in while every older login of the account ends.
const storeFreshLogin = (accessToken) => {
  if (!accessToken) return;
  setCookie("accessToken", accessToken);
  setCookie("userInfo", JSON.stringify(jwtDecode(accessToken)));
};

/**
 * Settings → Password: the restaurant owner changes their own password
 * (POST /auth/owner/change-password). The API ends every other login of the
 * account and answers with a fresh login for this browser, which is stored
 * here (the token cookie), so the owner stays signed in.
 */
export default function ChangePassword() {
  const [lang, setLang] = useState(() => initialLang(readUserInfo()));
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const t = PASSWORD_TEXTS[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const impersonating = isOwnerSession();
  const username = readUserInfo().username || "";

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setError(null);
    setDone(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    const problem = checkNewPassword(form, t);
    if (problem) return setError(problem);
    setSaving(true);
    try {
      const token = getCookie("accessToken");
      const { data } = await axios.post(
        OWNER_CHANGE_PASSWORD_URL,
        { current_password: form.current, new_password: form.next },
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
      storeFreshLogin(data && data.accessToken);
      setForm(EMPTY);
      setDone(true);
    } catch (err) {
      setError(changeErrorText(err, t));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container dir={dir} lang={lang} onSubmit={submit} noValidate>
      <HeaderRow>
        <HeaderBlock>
          <Title dir={dir}>{t.title}</Title>
          <Subtitle>{impersonating ? t.ownerOnly : t.subtitle}</Subtitle>
        </HeaderBlock>
        <LangButton type="button" onClick={() => { setLang(lang === "ar" ? "en" : "ar"); setError(null); }} lang={lang === "ar" ? "en" : "ar"}>
          {t.language}
        </LangButton>
      </HeaderRow>

      {!impersonating && (
        <>
          {/* For password managers: which account this password belongs to. */}
          <input type="text" name="username" autoComplete="username" value={username} readOnly hidden />
          <Field>
            {t.current}
            <Input type="password" name="current-password" autoComplete="current-password" dir={dir} value={form.current} onChange={set("current")} $error={Boolean(error) && !form.current} required />
          </Field>
          <Field>
            {t.next}
            <Input type="password" name="new-password" autoComplete="new-password" dir={dir} value={form.next} onChange={set("next")} minLength={MIN_OWNER_PASSWORD_LENGTH} required />
            <Hint>{t.hint(MIN_OWNER_PASSWORD_LENGTH)}</Hint>
          </Field>
          <Field>
            {t.confirm}
            <Input type="password" name="confirm-password" autoComplete="new-password" dir={dir} value={form.confirm} onChange={set("confirm")} required />
          </Field>

          {error && <Message role="alert">{error}</Message>}
          {done && <Message role="status" $ok>{t.done}</Message>}

          <Actions>
            <LoadingButton
              type="submit"
              variant="contained"
              loading={saving}
              disabled={!form.current || !form.next || !form.confirm}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: "14px",
                letterSpacing: 0, // Arabic letters must stay joined
                borderRadius: "10px",
                px: 2.5,
                boxShadow: "0 4px 14px rgba(94, 171, 177, 0.35)",
                background: "linear-gradient(135deg, #5eabb1 0%, #4a9499 100%)",
                "&:hover": { background: "linear-gradient(135deg, #4f9ea4 0%, #3d858a 100%)" },
              }}
            >
              {saving ? t.saving : t.save}
            </LoadingButton>
          </Actions>
        </>
      )}
    </Container>
  );
}
