"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, CalendarX } from "lucide-react";

interface FormData {
  name:      string;
  phone:     string;
  email:     string;
  date:      string;
  time:      string;
  partySize: string;
  seating:   "Indoor" | "Private Room" | "Outdoor" | "";
  occasion:  string;
  requests:  string;
}

const INITIAL: FormData = {
  name:      "",
  phone:     "",
  email:     "",
  date:      "",
  time:      "",
  partySize: "2",
  seating:   "",
  occasion:  "",
  requests:  "",
};

const TIMES = [
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30",
];

function isFriday(dateStr: string): boolean {
  if (!dateStr) return false;
  const d = new Date(`${dateStr}T00:00:00`);
  return d.getDay() === 5;
}

function getMinDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

type Submitted = { name: string; date: string; time: string; partySize: string; seating: string };

export function ReserveForm() {
  const [form, setForm]         = useState<FormData>(INITIAL);
  const [fridayError, setFridayError] = useState(false);
  const [submitted, setSubmitted] = useState<Submitted | null>(null);
  const [loading, setLoading]   = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "date") {
      setFridayError(isFriday(value));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isFriday(form.date)) { setFridayError(true); return; }
    setLoading(true);
    // TODO: wire up to real backend
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted({
      name:      form.name,
      date:      form.date,
      time:      form.time,
      partySize: form.partySize,
      seating:   form.seating,
    });
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-center py-16 px-8 rounded-3xl bg-white border border-wood/10 shadow-sm max-w-md mx-auto"
      >
        <CheckCircle size={52} className="text-sage mx-auto mb-5" />
        <h2 className="font-heading text-3xl font-bold text-charcoal mb-1">
          Tempahan Diterima
        </h2>
        <p className="text-charcoal/50 text-sm mb-8">Reservation Received</p>
        <div className="text-left space-y-3 bg-cream-dark rounded-2xl p-5 text-sm">
          <Row label="Guest"   value={submitted.name} />
          <Row label="Date"    value={new Date(`${submitted.date}T00:00:00`).toLocaleDateString("en-MY", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} />
          <Row label="Time"    value={submitted.time} />
          <Row label="Party"   value={`${submitted.partySize} guests`} />
          {submitted.seating && <Row label="Seating" value={submitted.seating} />}
        </div>
        <p className="text-charcoal/50 text-xs mt-6 leading-relaxed">
          Our team will confirm your reservation via phone or WhatsApp shortly.
          <br />
          <strong className="text-charcoal">+60 13-460 0663</strong>
        </p>
        <button
          onClick={() => setSubmitted(null)}
          className="mt-6 text-terracotta text-sm font-semibold underline underline-offset-2"
        >
          Make another reservation
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-3xl border border-wood/10 shadow-sm p-7 md:p-10 max-w-2xl mx-auto space-y-6"
    >
      {/* Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full Name" required>
          <input
            id="name" name="name" type="text" autoComplete="name"
            value={form.name} onChange={handleChange} required
            placeholder="Ahmad Faris"
            className={inputCls}
          />
        </Field>
        <Field label="Phone / WhatsApp" required>
          <input
            id="phone" name="phone" type="tel" autoComplete="tel"
            value={form.phone} onChange={handleChange} required
            placeholder="+60 1X-XXX XXXX"
            className={inputCls}
          />
        </Field>
      </div>

      {/* Email */}
      <Field label="Email Address" required>
        <input
          id="email" name="email" type="email" autoComplete="email"
          value={form.email} onChange={handleChange} required
          placeholder="you@example.com"
          className={inputCls}
        />
      </Field>

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field
          label="Date"
          required
          hint={fridayError ? undefined : undefined}
        >
          <input
            id="date" name="date" type="date"
            min={getMinDate()}
            value={form.date} onChange={handleChange} required
            className={`${inputCls} ${fridayError ? "border-red-400 focus:ring-red-400" : ""}`}
          />
          <AnimatePresence>
            {fridayError && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-red-500 text-xs mt-1.5"
              >
                <CalendarX size={13} />
                We are closed on Fridays. Please choose another day.
              </motion.p>
            )}
          </AnimatePresence>
        </Field>
        <Field label="Time" required>
          <select
            id="time" name="time" value={form.time} onChange={handleChange} required
            className={selectCls}
          >
            <option value="" disabled>Select a time</option>
            {TIMES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      {/* Party size & Seating */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Number of Guests" required>
          <select
            id="partySize" name="partySize" value={form.partySize} onChange={handleChange} required
            className={selectCls}
          >
            {[1,2,3,4,5,6,7,8,9,10,"10+"].map((n) => (
              <option key={n} value={String(n)}>{n} {Number(n) === 1 ? "guest" : "guests"}</option>
            ))}
          </select>
        </Field>
        <Field label="Seating Preference" required>
          <select
            id="seating" name="seating" value={form.seating} onChange={handleChange} required
            className={selectCls}
          >
            <option value="" disabled>Choose seating</option>
            <option>Indoor</option>
            <option>Private Room</option>
            <option>Outdoor</option>
          </select>
        </Field>
      </div>

      {/* Occasion */}
      <Field label="Occasion (optional)">
        <input
          id="occasion" name="occasion" type="text"
          value={form.occasion} onChange={handleChange}
          placeholder="Birthday, Anniversary, Business lunch…"
          className={inputCls}
        />
      </Field>

      {/* Special requests */}
      <Field label="Special Requests (optional)">
        <textarea
          id="requests" name="requests" rows={3}
          value={form.requests} onChange={handleChange}
          placeholder="Dietary requirements, allergies, accessibility needs, set-up preferences…"
          className={`${inputCls} resize-none`}
        />
      </Field>

      {/* Note */}
      <p className="text-charcoal/50 text-xs leading-relaxed">
        Walk-ins are always welcome — booking is recommended especially for lunch and weekends.
        For private dining or event catering, mention it in your special requests.
      </p>

      <button
        type="submit"
        disabled={loading || fridayError}
        className="w-full py-4 rounded-2xl bg-terracotta text-cream font-semibold text-base hover:bg-terra-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
      >
        {loading ? "Sending…" : "Reserve My Table"}
      </button>
    </form>
  );
}

function Field({
  label, required, hint, children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-charcoal text-sm font-medium">
        {label}
        {required && <span className="text-terracotta ml-0.5">*</span>}
      </label>
      {children}
      {hint && <p className="text-charcoal/45 text-xs">{hint}</p>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-charcoal/50">{label}</span>
      <span className="text-charcoal font-medium text-right">{value}</span>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-cream px-4 py-3 text-charcoal text-sm placeholder:text-charcoal/35 focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent transition";

const selectCls =
  "w-full rounded-xl border border-border bg-cream px-4 py-3 text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent transition appearance-none";
