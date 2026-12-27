/**
 * Owner dashboard → Staff: people who use the counter screen, their role
 * (cashier / manager), PIN, branch, and a staff phone (stamps to it need a
 * manager). Changing a PIN or role, or switching someone off, signs them out.
 */
import React, { useCallback, useEffect, useState } from "react";
import { api, ownerToken } from "../../engage/api";
import { Button, Card, Grid, H2, Input, Label, Muted, Notice, Pill, Row, Scroll, Select, Spinner, Table } from "../../engage/ui";

const EMPTY = { name: "", staff_role: "cashier", pin: "", phone: "", branch_id: "" };

export default function StaffTab({ branches = [] }) {
  const [data, setData] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState(null);

  const load = useCallback(() => api.get("/owner/staff", { token: ownerToken() }).then(setData).catch((e) => setMsg({ tone: "bad", text: e.message })), []);
  useEffect(() => {
    load();
  }, [load]);

  const save = async (e) => {
    e.preventDefault();
    setMsg(null);
    const body = { name: form.name, staff_role: form.staff_role, phone: form.phone || null, branch_id: form.branch_id || null };
    if (form.pin) body.pin = form.pin;
    try {
      if (editing) await api.patch(`/owner/staff/${editing}`, body, { token: ownerToken() });
      else await api.post("/owner/staff", body, { token: ownerToken() });
      setMsg({ tone: "ok", text: editing ? "Saved." : `${form.name} can now sign in on the counter screen with their PIN.` });
      setForm(EMPTY);
      setEditing(null);
      load();
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    }
  };

  const toggle = async (s) => {
    try {
      await api.patch(`/owner/staff/${s.id}`, { is_active: !s.is_active }, { token: ownerToken() });
      load();
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    }
  };
  const revoke = async (s) => {
    await api.post(`/owner/staff/${s.id}/revoke`, {}, { token: ownerToken() }).catch(() => {});
    setMsg({ tone: "ok", text: `${s.name} was signed out of every device.` });
  };

  if (!data) return msg ? <Notice $tone="bad">{msg.text}</Notice> : <Spinner />;
  const f = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <Card>
        <H2>Counter screen</H2>
        <Muted>Open this on the counter phone or tablet and bookmark it. Staff tap their name and type their PIN.</Muted>
        <Row $wrap>
          <Input readOnly value={data.staff_url} dir="ltr" onFocus={(e) => e.target.select()} />
          <Button onClick={() => window.open(data.staff_url, "_blank", "noopener")}>Open</Button>
        </Row>
      </Card>

      <Card as="form" onSubmit={save}>
        <H2>{editing ? "Edit staff member" : "Add a staff member"}</H2>
        <Grid $min="200px">
          <div><Label htmlFor="sn">Name</Label><Input id="sn" required value={form.name} onChange={f("name")} /></div>
          <div>
            <Label htmlFor="sr">Role</Label>
            <Select id="sr" value={form.staff_role} onChange={f("staff_role")}>
              <option value="cashier">Cashier: orders, stamps, rewards</option>
              <option value="manager">Manager: + undo, corrections, reports</option>
            </Select>
          </div>
          <div><Label htmlFor="sp">{editing ? "New PIN, 6 digits (leave empty to keep)" : "PIN (6 digits)"}</Label><Input id="sp" inputMode="numeric" pattern="\d{6}" minLength={6} required={!editing} value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value.replace(/\D/g, "").slice(0, 6) })} /></div>
          <div><Label htmlFor="sph">Their own phone (optional)</Label><Input id="sph" type="tel" dir="ltr" value={form.phone} onChange={f("phone")} /></div>
          {branches.length > 1 && (
            <div>
              <Label htmlFor="sb">Branch</Label>
              <Select id="sb" value={form.branch_id} onChange={f("branch_id")}>
                <option value="">All branches</option>
                {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </Select>
            </div>
          )}
        </Grid>
        <Muted $small>With their phone saved, a cashier can't stamp their own card; a manager must.</Muted>
        {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
        <Row>
          <Button type="submit">{editing ? "Save" : "Add"}</Button>
          {editing && <Button type="button" $variant="ghost" onClick={() => { setEditing(null); setForm(EMPTY); }}>Cancel</Button>}
        </Row>
      </Card>

      <Card>
        <H2>Team</H2>
        {data.staff.length === 0 ? <Muted>No staff yet.</Muted> : (
          <Scroll>
            <Table>
              <thead><tr><th>Name</th><th>Role</th><th>Last sign-in</th><th>Status</th><th /></tr></thead>
              <tbody>
                {data.staff.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.staff_role}</td>
                    <td>{s.last_login_at ? new Date(s.last_login_at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "never"}</td>
                    <td><Pill $tone={s.is_active ? "ok" : "bad"}>{s.is_active ? "active" : "off"}</Pill></td>
                    <td>
                      <Row $wrap $gap="6px">
                        <Button $variant="ghost" onClick={() => { setEditing(s.id); setForm({ name: s.name, staff_role: s.staff_role, pin: "", phone: s.phone || "", branch_id: s.branch_id || "" }); }}>Edit</Button>
                        <Button $variant="ghost" onClick={() => toggle(s)}>{s.is_active ? "Switch off" : "Switch on"}</Button>
                        <Button $variant="ghost" onClick={() => revoke(s)}>Sign out everywhere</Button>
                      </Row>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Scroll>
        )}
      </Card>
    </>
  );
}
