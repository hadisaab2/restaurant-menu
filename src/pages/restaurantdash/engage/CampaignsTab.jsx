/**
 * Owner dashboard → Campaigns: pick who gets it, write it (English/Arabic),
 * add an image, see the exact count and credit cost, send now or schedule.
 * Also the WhatsApp message log (what was sent, skipped or failed).
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, ownerToken } from "../../engage/api";
import { Button, Card, Grid, H2, Input, Label, Muted, Notice, Pill, Row, Scroll, Select, Spinner, TabBtn, Table, Tabs, TextArea } from "../../engage/ui";

const PRESETS = {
  winback: { name: "We miss you", segment: "lapsed_60", en: "We miss you! Come back this week and get 10% off your order.", ar: "اشتقنالك! ارجع هالأسبوع وخود خصم ١٠٪ على طلبك." },
  birthday: { name: "Birthday treat", segment: "birthday_month", en: "Happy birthday! A treat is waiting for you this month.", ar: "عيد ميلاد سعيد! في هدية بانتظارك هالشهر." },
  newitem: { name: "New on the menu", segment: "regulars", en: "New on our menu: come try it before anyone else!", ar: "جديد عنا: تعا جرّبه قبل الكل!" },
  oneaway: { name: "One stamp away", segment: "one_away", en: "You're one stamp away from your reward. See you soon!", ar: "باقي طابع واحد لمكافأتك. منشوفك قريبًا!" },
};
const MAX = 300;
const when = (d) => (d ? new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Beirut", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
const TONE = { sent: "ok", delivered: "ok", read: "ok", failed: "bad", skipped: "warn", queued: undefined, sending: undefined };

function NewCampaign({ segments, balance, onDone }) {
  // A segment handed over from Customers → "Send a campaign to this group".
  const [c, setC] = useState(() => {
    let segment = "all";
    try {
      segment = sessionStorage.getItem("menugic_campaign_segment") || "all";
      sessionStorage.removeItem("menugic_campaign_segment");
    } catch (e) {
      /* ignore */
    }
    return { name: "", segment: segments[segment] ? segment : "all", message_en: "", message_ar: "", image_url: "", schedule: "" };
  });
  const [preview, setPreview] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    setPreview(null);
    api.post("/owner/campaigns/preview", { segment: c.segment }, { token: ownerToken() }).then(setPreview).catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, [c.segment]);

  const applyPreset = (p) => setC({ ...c, name: p.name, segment: p.segment, message_en: p.en, message_ar: p.ar });
  const upload = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("image", file);
    setBusy(true);
    try {
      const r = await api.post("/owner/campaigns/image", fd, { token: ownerToken() });
      setC((x) => ({ ...x, image_url: r.image_url }));
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const send = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      // The datetime input is Beirut wall clock; send it as an absolute time.
      let scheduled_at;
      if (c.schedule) {
        const [d, t] = c.schedule.split("T");
        const guess = new Date(`${d}T${t}:00Z`);
        const offset = (new Date(guess.toLocaleString("en-US", { timeZone: "Asia/Beirut" })) - new Date(guess.toLocaleString("en-US", { timeZone: "UTC" }))) / 60000;
        scheduled_at = new Date(guess.getTime() - offset * 60000).toISOString();
      }
      const r = await api.post("/owner/campaigns", { name: c.name, segment: c.segment, message_en: c.message_en, message_ar: c.message_ar, image_url: c.image_url || null, scheduled_at }, { token: ownerToken() });
      setMsg({ tone: "ok", text: r.campaign.status === "sent" ? `Sent to ${r.campaign.queued_count} customers.` : `Scheduled for ${when(r.campaign.scheduled_at)}.` });
      onDone();
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const short = preview && preview.recipients > balance;
  return (
    <Card as="form" onSubmit={send}>
      <H2>New campaign</H2>
      <Row $wrap $gap="6px">
        {Object.entries(PRESETS).map(([k, p]) => <Button key={k} type="button" $variant="ghost" onClick={() => applyPreset(p)}>{p.name}</Button>)}
      </Row>
      <Grid $min="220px">
        <div><Label htmlFor="cn">Name (only you see it)</Label><Input id="cn" required value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /></div>
        <div>
          <Label htmlFor="cs">Who gets it</Label>
          <Select id="cs" value={c.segment} onChange={(e) => setC({ ...c, segment: e.target.value })}>
            {Object.entries(segments).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
        </div>
      </Grid>
      <Label htmlFor="ce">Message in English ({c.message_en.length}/{MAX})</Label>
      <TextArea id="ce" maxLength={MAX} value={c.message_en} onChange={(e) => setC({ ...c, message_en: e.target.value })} />
      <Label htmlFor="ca">Message in Arabic ({c.message_ar.length}/{MAX})</Label>
      <TextArea id="ca" dir="rtl" maxLength={MAX} value={c.message_ar} onChange={(e) => setC({ ...c, message_ar: e.target.value })} />
      <Label>Image (optional, JPG or PNG, costs nothing extra)</Label>
      <Row $wrap>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png" onChange={upload} hidden />
        <Button type="button" $variant="ghost" disabled={busy} onClick={() => fileRef.current && fileRef.current.click()}>{c.image_url ? "Change image" : "Add image"}</Button>
        {c.image_url && <img src={c.image_url} alt="" style={{ height: 64, borderRadius: 8 }} />}
        {c.image_url && <Button type="button" $variant="ghost" onClick={() => setC({ ...c, image_url: "" })}>Remove</Button>}
      </Row>
      <Label htmlFor="cw">Send at (Beirut time, empty = now)</Label>
      <Input id="cw" type="datetime-local" value={c.schedule} onChange={(e) => setC({ ...c, schedule: e.target.value })} style={{ maxWidth: 260 }} />
      {preview ? (
        <Notice $tone={short ? "bad" : preview.recipients ? "ok" : "warn"}>
          <strong>{preview.recipients} customer{preview.recipients === 1 ? "" : "s"} will receive this</strong> · {preview.recipients} credit{preview.recipients === 1 ? "" : "s"} (you have {balance}).
          {preview.capped > 0 && ` ${preview.capped} already got an offer this week and will be skipped.`}
          {short && " Not enough credits: ask Menugic to top up."}
        </Notice>
      ) : <Spinner />}
      <Muted $small>Only customers who said yes to offers get campaigns. Messages wait until 10:00 if sent between 21:00 and 10:00. Anything not delivered is refunded.</Muted>
      {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
      <Button type="submit" $big disabled={busy || !preview || !preview.recipients || short || (!c.message_en && !c.message_ar)}>
        {c.schedule ? "Schedule campaign" : "Send campaign"}
      </Button>
    </Card>
  );
}

export default function CampaignsTab({ campaignsOn }) {
  const [sub, setSub] = useState(campaignsOn ? "campaigns" : "messages");
  const [data, setData] = useState(null);
  const [log, setLog] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    if (campaignsOn) api.get("/owner/campaigns", { token: ownerToken() }).then(setData).catch((e) => setError(e.message));
    api.get("/owner/messages", { token: ownerToken() }).then(setLog).catch(() => setLog({ messages: [] }));
  }, [campaignsOn]);
  useEffect(() => {
    load();
  }, [load]);

  const cancel = async (id) => {
    await api.post(`/owner/campaigns/${id}/cancel`, {}, { token: ownerToken() }).catch((e) => setError(e.message));
    load();
  };

  return (
    <>
      <Tabs>
        {campaignsOn && <TabBtn $active={sub === "campaigns"} onClick={() => setSub("campaigns")}>Campaigns</TabBtn>}
        <TabBtn $active={sub === "messages"} onClick={() => setSub("messages")}>WhatsApp log</TabBtn>
      </Tabs>
      {error && <Notice $tone="bad">{error}</Notice>}
      {sub === "campaigns" && (!data ? <Spinner /> : (
        <>
          <Card $tight><Row $between><strong>Message credits</strong><Pill $tone={data.balance > 0 ? "ok" : "bad"}>{data.balance} left</Pill></Row></Card>
          <NewCampaign segments={data.segments} balance={data.balance} onDone={load} />
          <Card>
            <H2>History</H2>
            {data.campaigns.length === 0 ? <Muted>No campaigns yet.</Muted> : (
              <Scroll>
                <Table>
                  <thead><tr><th>Name</th><th>Who</th><th>When</th><th>Status</th><th>Sent to WhatsApp</th><th>Not sent (refunded)</th><th>Waiting</th><th /></tr></thead>
                  <tbody>
                    {data.campaigns.map((c) => (
                      <tr key={c.id}>
                        <td>{c.name}</td>
                        <td>{data.segments[c.segment] || c.segment}</td>
                        <td>{when(c.scheduled_at)}</td>
                        <td><Pill $tone={c.status === "sent" ? "ok" : c.status === "cancelled" ? "bad" : undefined}>{c.status}</Pill></td>
                        <td>{c.outcome.sent}</td>
                        <td>{c.outcome.not_sent + c.skipped_count}</td>
                        <td>{c.outcome.waiting}</td>
                        <td>{c.status === "scheduled" && <Button $variant="ghost" onClick={() => cancel(c.id)}>Cancel</Button>}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Scroll>
            )}
          </Card>
        </>
      ))}
      {sub === "messages" && (!log ? <Spinner /> : (
        <Card>
          <Row $between $wrap>
            <H2>WhatsApp messages</H2>
            <Pill $tone={log.mode === "live" ? "ok" : "warn"}>{log.mode === "live" ? "Sending live" : log.mode === "sandbox" ? "Test mode" : "Automatic sending off"}</Pill>
          </Row>
          {!log.automatic && <Muted>Automatic messages are off for this restaurant: staff send receipts and "ready" messages with one tap from the counter screen.</Muted>}
          {log.messages.length === 0 ? <Muted>Nothing yet.</Muted> : (
            <Scroll>
              <Table>
                <thead><tr><th>When</th><th>What</th><th>To</th><th>Status</th><th>Note</th></tr></thead>
                <tbody>
                  {log.messages.map((m) => (
                    <tr key={m.id}>
                      <td>{when(m.created_at)}</td>
                      <td>{m.kind.replace(/_/g, " ")}</td>
                      <td dir="ltr">{m.to}</td>
                      <td><Pill $tone={TONE[m.status]}>{m.status === "sent" ? "sent to WhatsApp" : m.status}</Pill></td>
                      <td>{m.last_error || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Scroll>
          )}
        </Card>
      ))}
    </>
  );
}
