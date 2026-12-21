/**
 * /staff on the restaurant's subdomain: the counter phone or tablet.
 * Sign in by tapping your name and typing your PIN (the device stays signed
 * in for 12 hours), or as the owner. Then: Stamp, Orders, Appointments, as
 * switched on for the restaurant and allowed for the role.
 */
import React, { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { api, ownerSignIn, staffSession } from "./api";
import { Brand, Button, Card, H1, H2, Input, Label, Muted, Notice, Page, Row, Spinner, TabBtn, Tabs, Wrap } from "./ui";
import { Keypad } from "./StampScreen";
import StampScreen from "./StampScreen";
import OrdersScreen from "./OrdersScreen";
import AppointmentsScreen from "./AppointmentsScreen";

const PinDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 6px 0;
  span { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--brand); }
  span.on { background: var(--brand); }
`;
const NameGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`;

function Login({ slug, onSignedIn }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState(null);
  const [who, setWho] = useState(null);
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [owner, setOwner] = useState(false);
  const [creds, setCreds] = useState({ username: slug, password: "" });

  useEffect(() => {
    api.get(`/p/${slug}/staff`).then(setList).catch((e) => setError(e.message));
  }, [slug]);

  const submitPin = useCallback(
    async (value) => {
      setBusy(true);
      setError(null);
      try {
        const r = await api.post("/staff/login", { restaurant: slug, staff_id: who.id, pin: value });
        onSignedIn({ token: r.accessToken, name: r.staff.name });
      } catch (e) {
        setError(e.message);
        setPin("");
      } finally {
        setBusy(false);
      }
    },
    [slug, who, onSignedIn]
  );

  const submitOwner = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const r = await ownerSignIn(creds.username, creds.password);
      const me = await api.get("/staff/me", { token: r.accessToken });
      if (me.restaurant.name !== slug) throw new Error("This login belongs to another restaurant.");
      onSignedIn({ token: r.accessToken, name: "Owner" });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!list) return <Page>{error ? <Wrap><Notice $tone="bad">{error}</Notice></Wrap> : <Spinner />}</Page>;

  return (
    <Page $brand={list.restaurant.main_color}>
      <Wrap>
        <Brand restaurant={list.restaurant} />
        {!who && !owner && (
          <Card>
            <H1>Who's at the counter?</H1>
            {list.staff.length === 0 && <Muted>No staff yet. The owner adds staff and PINs in the dashboard (Staff tab).</Muted>}
            <NameGrid>
              {list.staff.map((s) => (
                <Button key={s.id} $big $variant="ghost" onClick={() => { setWho(s); setPin(""); setError(null); }}>{s.name}</Button>
              ))}
            </NameGrid>
            <Button $variant="ghost" onClick={() => setOwner(true)}>I'm the owner</Button>
          </Card>
        )}
        {who && (
          <Card>
            <Row $between>
              <H2>{who.name}</H2>
              <Button $variant="ghost" onClick={() => setWho(null)}>Back</Button>
            </Row>
            <Muted>Enter your PIN</Muted>
            <PinDots aria-label={`${pin.length} digits entered`}>{[0, 1, 2, 3, 4, 5].slice(0, Math.max(4, pin.length)).map((i) => <span key={i} className={i < pin.length ? "on" : ""} />)}</PinDots>
            <Keypad value={pin} onChange={setPin} max={6} />
            <Button $big disabled={busy || pin.length < 4} onClick={() => submitPin(pin)}>Sign in</Button>
            {error && <Notice $tone="bad">{error}</Notice>}
          </Card>
        )}
        {owner && (
          <Card as="form" onSubmit={submitOwner}>
            <Row $between>
              <H2>Owner sign-in</H2>
              <Button type="button" $variant="ghost" onClick={() => setOwner(false)}>Back</Button>
            </Row>
            <Label htmlFor="u">Username</Label>
            <Input id="u" value={creds.username} onChange={(e) => setCreds({ ...creds, username: e.target.value })} autoComplete="username" />
            <Label htmlFor="p">Password</Label>
            <Input id="p" type="password" value={creds.password} onChange={(e) => setCreds({ ...creds, password: e.target.value })} autoComplete="current-password" />
            {error && <Notice $tone="bad">{error}</Notice>}
            <Button type="submit" $big disabled={busy}>Sign in</Button>
          </Card>
        )}
        {!who && !owner && error && <Notice $tone="bad">{error}</Notice>}
      </Wrap>
    </Page>
  );
}

export default function StaffApp({ slug }) {
  const [session, setSession] = useState(() => staffSession.get(slug));
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState(null);

  const signOut = useCallback(() => {
    staffSession.clear(slug);
    setSession(null);
    setMe(null);
    setTab(null);
  }, [slug]);

  useEffect(() => {
    if (!session) return;
    api
      .get("/staff/me", { token: session.token })
      .then((m) => {
        setMe(m);
        setError(null);
      })
      .catch((e) => (e.status === 401 || e.status === 403 ? signOut() : setError(e.message)));
  }, [session, signOut]);

  if (!session) {
    return (
      <Login
        slug={slug}
        onSignedIn={(s) => {
          staffSession.set(slug, s);
          setSession(s);
        }}
      />
    );
  }
  if (!me) return <Page>{error ? <Wrap><Notice $tone="bad">{error}</Notice><Button onClick={signOut}>Sign out</Button></Wrap> : <Spinner />}</Page>;

  const has = (f) => me.features.includes(f);
  const tabs = [
    has("loyalty") && me.permissions.includes("stamps.add") && { key: "stamp", label: "Stamp" },
    has("order_tracking") && me.permissions.includes("orders.view") && { key: "orders", label: "Orders" },
    has("appointments") && me.permissions.includes("appointments.view") && { key: "appointments", label: "Appointments" },
  ].filter(Boolean);
  const current = tab || (tabs[0] && tabs[0].key);
  const loyaltyReady = me.program && me.program.is_active;

  return (
    <Page $brand={me.restaurant.main_color}>
      <Wrap>
        <Brand restaurant={me.restaurant} right={<Button $variant="ghost" onClick={signOut}>Sign out</Button>} />
        <Muted $small>Signed in as {me.actor.name} ({me.actor.role})</Muted>
        {tabs.length > 1 && (
          <Tabs>
            {tabs.map((t) => <TabBtn key={t.key} $active={current === t.key} onClick={() => setTab(t.key)}>{t.label}</TabBtn>)}
          </Tabs>
        )}
        {tabs.length === 0 && <Notice>Nothing is switched on for your role yet. Ask the owner.</Notice>}
        {current === "stamp" && (loyaltyReady ? <StampScreen token={session.token} program={me.program} /> : <Notice $tone="warn">The loyalty card isn't set up yet. The owner sets it up in the dashboard (Loyalty tab).</Notice>)}
        {current === "orders" && <OrdersScreen token={session.token} />}
        {current === "appointments" && <AppointmentsScreen token={session.token} loyaltyOn={has("loyalty") && loyaltyReady} />}
      </Wrap>
    </Page>
  );
}
