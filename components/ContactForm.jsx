"use client";

import { useState } from "react";
import { services, site } from "@/data/site";

const EMPTY = { name: "", email: "", company: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const toggle = (service) =>
    setPicked((p) => (p.includes(service) ? p.filter((s) => s !== service) : [...p, service]));

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, services: picked }),
      });
      if (!res.ok) throw new Error("Request failed");

      setStatus("sent");
      setValues(EMPTY);
      setPicked([]);
    } catch {
      // No mail provider wired up yet — hand the message to their email client
      // so nothing is lost. Remove this once /api/contact really sends.
      const body = [
        `Name: ${values.name}`,
        `Company: ${values.company}`,
        `Email: ${values.email}`,
        `Services: ${picked.join(", ") || "—"}`,
        "",
        values.message,
      ].join("\n");

      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "New project enquiry"
      )}&body=${encodeURIComponent(body)}`;
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="c-name">Your name</label>
        <input
          id="c-name"
          name="name"
          required
          value={values.name}
          onChange={set("name")}
          placeholder="Jordan Reed"
          autoComplete="name"
        />
      </div>

      <div className="field">
        <label htmlFor="c-company">Company</label>
        <input
          id="c-company"
          name="company"
          value={values.company}
          onChange={set("company")}
          placeholder="Where you work"
          autoComplete="organization"
        />
      </div>

      <div className="field">
        <label htmlFor="c-email">Email</label>
        <input
          id="c-email"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={set("email")}
          placeholder="you@company.com"
          autoComplete="email"
        />
      </div>

      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--muted)",
            marginBottom: 12,
            padding: 0,
          }}
        >
          What do you need?
        </legend>

        <div className="picks">
          {services.map((s) => (
            <label className="pick" key={s}>
              <input type="checkbox" checked={picked.includes(s)} onChange={() => toggle(s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="c-message">Tell us about the project</label>
        <textarea
          id="c-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={set("message")}
          placeholder="Timeline, venue, deliverables — whatever you already know."
        />
      </div>

      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      <p className="form__note" role="status" aria-live="polite">
        {status === "sent" && "Thanks — we'll come back to you within one business day."}
        {status === "error" && "Opening your email app instead. Send that message and we'll pick it up."}
      </p>
    </form>
  );
}
