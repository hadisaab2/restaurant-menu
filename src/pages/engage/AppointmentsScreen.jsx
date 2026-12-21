/**
 * Appointment book for one Beirut day: book, confirm (one-tap WhatsApp),
 * remind, mark Came / No-show / Cancelled; "Came" offers the loyalty stamp.
 * Used on the staff screen and in the owner dashboard.
 */
import React, { useCallback, useEffect, useState } from "react";
import { api, actionKey, openWhatsApp } from "./api";
import { Button, Card, H2, Input, Label, Muted, Notice, Pill, Row, Select, Spinner, TextArea } from "./ui";

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Beirut" }).format(new Date());
const timeOf = (d) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", minute: "2-digit" }).format(new Date(d));
const TONE = { booked: "warn", confirmed: undefined, came: "ok", no_show: "bad", cancelled: "bad" };
const LABEL = { booked: "Booked", confirmed: "Confirmed", came: "Came", no_show: "No-show", cancelled: "Cancelled" };

export default function AppointmentsScreen({ token, loyaltyOn }) {
  const [day, setDay] = useState(today());
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ customer_name: "", phone: "", time: "10:00", duration_minutes: 30, product_id: "", note: "" });
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState(null);

  const load = useCallback(async () => {
    try {
      setData(await api.get("/staff/appointments", { token, params: { date: day } }));
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  }, [token, day]);
  useEffect(() => {
    setData(null);
    load();
  }, [load]);

  const book = async (e) => {
    e.preventDefault();
    setBusy(true);
    setFlash(null);
    try {
      const r = await api.post(
        "/staff/appointments",
        { ...form, product_id: form.product_id || null, start_at: `${day}T${form.time}` },
        { token }
      );
      setFlash({ tone: "ok", text: `Booked ${r.appointment.customer_name} at ${timeOf(r.appointment.start_at)}.`, link: r.confirm_link, label: "Send confirmation on WhatsApp" });
      setShowForm(false);
      setForm({ ...form, customer_name: "", phone: "", note: "" });
      load();
    } catch (err) {
      setFlash({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const move = async (a, status) => {
    setBusy(true);
    setFlash(null);
    try {
      const r = await api.post(`/staff/appointments/${a.id}/status`, { status }, { token });
      if (status === "confirmed") setFlash({ tone: "ok", text: `${a.customer_name} confirmed.`, link: r.confirm_link, label: "Send confirmation on WhatsApp" });
      if (status === "came" && r.can_stamp && loyaltyOn) setFlash({ tone: "ok", text: `${a.customer_name} came.`, stampFor: a });
      load();
    } catch (err) {
      setFlash({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const stamp = async (a) => {
    setBusy(true);
    try {
      const r = await api.post("/staff/stamps", { phone: a.phone, name: a.customer_name, confirm_new: true, offers_opt_in: false, idempotency_key: `appt-${a.id}-${actionKey()}` }, { token });
      setFlash({ tone: "ok", text: `Stamp added: ${r.customer.stamps}/${r.customer.needed}${r.reward_issued ? " · reward unlocked 🎉" : ""}.`, link: r.queued ? null : r.receipt_link, label: "Send stamp receipt" });
    } catch (err) {
      setFlash({ tone: "warn", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const services = (data && data.services) || [];

  return (
    <>
      <Card $tight>
        <Row $between $wrap>
          <Input type="date" value={day} onChange={(e) => setDay(e.target.value || today())} style={{ maxWidth: 200 }} />
          <Button onClick={() => setShowForm(!showForm)}>{showForm ? "Close" : "+ New appointment"}</Button>
        </Row>
      </Card>

      {showForm && (
        <Card as="form" onSubmit={book}>
          <H2>New appointment · {day}</H2>
          <Label htmlFor="an">Name</Label>
          <Input id="an" required value={form.customer_name} onChange={set("customer_name")} />
          <Label htmlFor="ap">Phone</Label>
          <Input id="ap" required type="tel" inputMode="tel" dir="ltr" placeholder="70 123 456" value={form.phone} onChange={set("phone")} />
          <Row $wrap>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label htmlFor="at">Time</Label>
              <Input id="at" type="time" required value={form.time} onChange={set("time")} />
            </div>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label htmlFor="ad">Minutes</Label>
              <Input id="ad" type="number" min="5" max="600" value={form.duration_minutes} onChange={set("duration_minutes")} />
            </div>
          </Row>
          {services.length > 0 && (
            <>
              <Label htmlFor="as">Service</Label>
              <Select id="as" value={form.product_id} onChange={set("product_id")}>
                <option value="">—</option>
                {services.map((s) => <option key={s.id} value={s.id}>{s.en_name}</option>)}
              </Select>
            </>
          )}
          <Label htmlFor="ano">Note</Label>
          <TextArea id="ano" value={form.note} onChange={set("note")} />
          <Button type="submit" $big disabled={busy}>Book</Button>
        </Card>
      )}

      {flash && (
        <Notice $tone={flash.tone}>
          <div>{flash.text}</div>
          {flash.link && <Row style={{ marginTop: 8 }}><Button $variant="whatsapp" onClick={() => openWhatsApp(flash.link)}>{flash.label}</Button></Row>}
          {flash.stampFor && <Row style={{ marginTop: 8 }}><Button disabled={busy} onClick={() => stamp(flash.stampFor)}>+1 loyalty stamp</Button></Row>}
        </Notice>
      )}
      {error && <Notice $tone="bad">{error}</Notice>}
      {!data && !error && <Spinner />}
      {data && data.appointments.length === 0 && <Card><Muted>No appointments on this day.</Muted></Card>}
      {data &&
        data.appointments.map((a) => {
          const service = services.find((s) => s.id === a.product_id);
          const open = a.status === "booked" || a.status === "confirmed";
          return (
            <Card key={a.id}>
              <Row $between>
                <H2>{timeOf(a.start_at)} · {a.customer_name}</H2>
                <Pill $tone={TONE[a.status]}>{LABEL[a.status]}</Pill>
              </Row>
              <Muted $small dir="ltr">{a.phone} · {a.duration_minutes} min{service ? ` · ${service.en_name}` : ""}{a.reminded ? " · reminder sent" : ""}</Muted>
              {a.note && <Muted>{a.note}</Muted>}
              {open && (
                <Row $wrap>
                  {a.status === "booked" && <Button disabled={busy} onClick={() => move(a, "confirmed")}>Confirm</Button>}
                  <Button $variant="ok" disabled={busy} onClick={() => move(a, "came")}>Came</Button>
                  <Button $variant="ghost" disabled={busy} onClick={() => move(a, "no_show")}>No-show</Button>
                  <Button $variant="ghost" disabled={busy} onClick={() => move(a, "cancelled")}>Cancel</Button>
                  {!a.reminded && <Button $variant="whatsapp" onClick={() => openWhatsApp(a.reminder_link)}>Remind</Button>}
                </Row>
              )}
            </Card>
          );
        })}
    </>
  );
}
