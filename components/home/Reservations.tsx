"use client";

/**
 * Reservations: validated demo booking flow.
 * States: idle → inline errors → loading → confirmation (clearly a demo).
 * No data leaves the browser; the confirmation says so plainly.
 */
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CalendarCheck2, Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { EmberBurst } from "@/components/ui/EmberBurst";
import { cn } from "@/lib/utils";

interface FormState {
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

const INITIAL: FormState = {
  date: "",
  time: "",
  guests: "2 guests",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

const OCCASIONS = ["Quiet dinner", "Birthday", "Anniversary", "Family gathering", "Business"] as const;

const LUNCH_TIMES = ["12.00 pm", "12.30 pm", "1.00 pm", "1.30 pm", "2.00 pm", "2.30 pm"];
const DINNER_TIMES = ["7.00 pm", "7.30 pm", "8.00 pm", "8.30 pm", "9.00 pm", "9.30 pm", "10.00 pm"];

const ERRORS: Partial<Record<keyof FormState, string>> = {
  date: "Please choose a date. We are closed on Mondays.",
  time: "Please choose a time.",
  guests: "Please tell us how many guests.",
  name: "Please enter your name.",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid phone number.",
};

export function Reservations() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sending, setSending] = useState(false);
  const [occasion, setOccasion] = useState<string>("");
  const [submitted, setSubmitted] = useState<(FormState & { occasion: string }) | null>(null);
  const [reference, setReference] = useState("");

  // Local (not UTC) date, built after mount so a static build never bakes in a stale "today".
  const [todayISO, setTodayISO] = useState("");
  const [days, setDays] = useState<{ iso: string; dow: string; day: string; month: string; closed: boolean }[]>([]);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [otherDate, setOtherDate] = useState(false);

  useEffect(() => {
    const iso = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const now = new Date();
    setTodayISO(iso(now));
    setDays(
      Array.from({ length: 14 }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        return {
          iso: iso(d),
          dow: i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" }),
          day: String(d.getDate()),
          month: d.toLocaleDateString("en-IN", { month: "short" }),
          closed: d.getDay() === 1,
        };
      })
    );
  }, []);

  useEffect(() => {
    if (submitted) {
      document.getElementById("reserve-success")?.focus();
    }
  }, [submitted]);

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const guestCount = Math.min(8, Math.max(1, parseInt(form.guests, 10) || 2));
  const setGuests = (n: number) => {
    const clamped = Math.min(8, Math.max(1, n));
    set("guests")(`${clamped} guest${clamped === 1 ? "" : "s"}`);
  };

  const shortDate = (iso: string) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

  const validate = (f: FormState) => {
    const next: Partial<Record<keyof FormState, string>> = {};
    const chosen = f.date ? new Date(`${f.date}T12:00:00`) : null;
    if (!f.date || !chosen || Number.isNaN(chosen.getTime()) || f.date < todayISO || chosen.getDay() === 1) {
      next.date = ERRORS.date;
      if (f.date && chosen?.getDay() === 1) next.date = "We are closed on Mondays. Please pick another day.";
      else if (f.date && f.date < todayISO) next.date = "Please choose a date from today onwards.";
    }
    if (!f.time) next.time = ERRORS.time;
    if (!f.guests) next.guests = ERRORS.guests;
    if (f.name.trim().length < 2) next.name = ERRORS.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) next.email = ERRORS.email;
    const digits = f.phone.replace(/[^\d]/g, "");
    if (digits.length < 10 || digits.length > 13) next.phone = ERRORS.phone;
    return next;
  };

  const STEP_FIELDS: Record<1 | 2 | 3, (keyof FormState)[]> = {
    1: ["date", "guests"],
    2: ["time"],
    3: ["name", "email", "phone"],
  };

  const goNext = () => {
    const all = validate(form);
    const errs: Partial<Record<keyof FormState, string>> = {};
    for (const k of STEP_FIELDS[step]) if (all[k]) errs[k] = all[k];
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStep((s) => (s === 1 ? 2 : 3));
    document.getElementById("reserve-panel")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => (s === 3 ? 2 : 1));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      goNext();
      return;
    }
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      document.getElementById("reserve-form-error-summary")?.focus();
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSubmitted({ ...form, occasion });
      setReference(`EO-${Math.floor(1000 + Math.random() * 9000)}`);
    }, 1000);
  };

  const reset = () => {
    setForm(INITIAL);
    setErrors({});
    setOccasion("");
    setSubmitted(null);
    setStep(1);
    setOtherDate(false);
  };

  const isWeekend = form.date ? [0, 6].includes(new Date(`${form.date}T12:00:00`).getDay()) : false;
  const lunchTimes = isWeekend ? [...LUNCH_TIMES, "3.00 pm"] : LUNCH_TIMES;
  const summary = [form.date && shortDate(form.date), form.guests, form.time].filter(Boolean).join(" · ");

  const chip = (selected: boolean, extra?: string) =>
    cn(
      "min-h-[44px] rounded-[3px] border px-3.5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-terra",
      selected ? "border-terra bg-terra text-[#fff7ea]" : "border-line bg-ivory text-ink hover:border-ink/50",
      extra
    );

  const prettyDate = (iso: string) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const fieldError = (key: keyof FormState) =>
    errors[key] ? (
      <p className="m-0 mt-[7px] text-[13px] text-[#b3261e]" id={`err-${key}`}>
        {errors[key]}
      </p>
    ) : null;

  const inputCls = (key: keyof FormState) =>
    cn("field-input", errors[key] && "has-error");

  return (
    <section
      id="reservations"
      aria-labelledby="reserve-heading"
      className="bg-ivory py-[clamp(84px,10vw,148px)]"
    >
      <div className="wrap-x grid items-start gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-[96px]">
        <Reveal>
          <p className="eyebrow-label"><span className="section-index">07</span>Reservations</p>
          <h2
            id="reserve-heading"
            className="font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em]"
          >
            Reserve
            <br />a table.
          </h2>
          <p className="mt-6 max-w-[44ch] text-charcoal">
            Tell us when, and for how many. We will confirm your request by phone or email. A
            request here is not a confirmed booking until the restaurant replies.
          </p>
          <dl className="mb-[30px] mt-[34px] border-t border-line">
            {[
              ["Lunch", "Tue to Sun · 12.00 to 3.30 pm"],
              ["Dinner", "Tue to Sun · 7.00 to 11.00 pm"],
              ["Groups of 9+", "Please call us directly"],
              ["Closed", "Mondays"],
            ].map(([dt, dd]) => (
              <div
                key={dt}
                className="flex items-baseline justify-between gap-5 border-b border-line py-3.5 max-sm:flex-col max-sm:gap-0.5"
              >
                <dt className="flex-none pt-[3px] text-[11.5px] font-bold uppercase tracking-[0.18em] text-terra">
                  {dt}
                </dt>
                <dd className="m-0 text-right font-display text-[17px] max-sm:text-left">{dd}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[13px] text-faint">
            Showcase site: requests stay in your browser and are not sent to a restaurant.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div id="reserve-panel" className="scroll-mt-28 border border-line bg-parchment p-[clamp(26px,4vw,44px)]">
            {!submitted ? (
              <form id="reserve-form" onSubmit={onSubmit} noValidate>
                {/* progress */}
                <ol className="m-0 mb-7 grid list-none grid-cols-3 gap-3 p-0" aria-label="Booking steps">
                  {["When", "Time", "Your details"].map((label, i) => {
                    const n = (i + 1) as 1 | 2 | 3;
                    return (
                      <li key={label} aria-current={step === n ? "step" : undefined}>
                        <span className="block h-[3px] overflow-hidden bg-line">
                          <span
                            className={cn(
                              "block h-full origin-left bg-terra transition-transform duration-500",
                              step >= n ? "scale-x-100" : "scale-x-0"
                            )}
                          />
                        </span>
                        <span
                          className={cn(
                            "mt-2.5 block text-[11px] font-bold uppercase tracking-[0.16em]",
                            step === n ? "text-terra" : "text-faint"
                          )}
                        >
                          {n}. {label}
                        </span>
                      </li>
                    );
                  })}
                </ol>

                {summary && step > 1 && (
                  <p className="m-0 mb-6 font-display text-[19px] text-ink" aria-live="polite">
                    {summary}
                  </p>
                )}

                {step === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
                    <fieldset className="m-0 border-0 p-0">
                      <legend className="field-label">Choose a date</legend>
                      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
                        {days.map((d) => (
                          <button
                            key={d.iso}
                            type="button"
                            disabled={d.closed}
                            aria-pressed={form.date === d.iso}
                            aria-label={d.closed ? `${d.dow} ${d.day} ${d.month}, closed` : `${d.dow} ${d.day} ${d.month}`}
                            onClick={() => {
                              setOtherDate(false);
                              set("date")(d.iso);
                            }}
                            className={cn(
                              "flex w-[62px] flex-none flex-col items-center rounded-[3px] border py-2.5 transition-colors",
                              d.closed
                                ? "cursor-not-allowed border-linesoft bg-transparent text-faint"
                                : form.date === d.iso
                                  ? "border-terra bg-terra text-[#fff7ea]"
                                  : "border-line bg-ivory text-ink hover:border-ink/50"
                            )}
                          >
                            <span className="text-[10.5px] font-bold uppercase tracking-[0.1em]">{d.dow}</span>
                            <span className="font-display text-[22px] leading-tight">{d.day}</span>
                            <span className="text-[11px]">{d.closed ? "Closed" : d.month}</span>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setOtherDate((v) => !v)}
                        className="mt-2 border-b border-line pb-0.5 text-[13px] text-terradark hover:border-terra"
                        aria-expanded={otherDate}
                      >
                        {otherDate ? "Hide calendar" : "Pick another date"}
                      </button>
                      {otherDate && (
                        <div className="mt-3 max-w-[260px]">
                          <label htmlFor="f-date" className="sr-only">Date</label>
                          <input
                            type="date"
                            id="f-date"
                            min={todayISO}
                            value={form.date}
                            onChange={(e) => set("date")(e.target.value)}
                            aria-invalid={!!errors.date}
                            aria-describedby={errors.date ? "err-date" : undefined}
                            className={inputCls("date")}
                          />
                        </div>
                      )}
                      {fieldError("date")}
                    </fieldset>

                    <div className="mt-7">
                      <p className="field-label" id="guests-label">Guests</p>
                      <div className="flex items-center gap-4" role="group" aria-labelledby="guests-label">
                        <button
                          type="button"
                          onClick={() => setGuests(guestCount - 1)}
                          disabled={guestCount <= 1}
                          aria-label="One fewer guest"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ivory transition-colors hover:border-ink disabled:opacity-30"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="min-w-[96px] text-center font-display text-[22px]" aria-live="polite">
                          {form.guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests(guestCount + 1)}
                          disabled={guestCount >= 8}
                          aria-label="One more guest"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ivory transition-colors hover:border-ink disabled:opacity-30"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <p className="m-0 mt-2 text-[13px] text-muted">Nine or more? Please call us so the kitchen can plan.</p>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
                    {[
                      ["Lunch", lunchTimes],
                      ["Dinner", DINNER_TIMES],
                    ].map(([label, times]) => (
                      <fieldset key={label as string} className="m-0 mb-6 border-0 p-0">
                        <legend className="field-label">{label as string}</legend>
                        <div className="flex flex-wrap gap-2">
                          {(times as string[]).map((t) => (
                            <button
                              key={t}
                              type="button"
                              aria-pressed={form.time === t}
                              onClick={() => set("time")(t)}
                              className={chip(form.time === t)}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    ))}
                    {fieldError("time")}
                    <fieldset className="m-0 mt-2 border-0 p-0">
                      <legend className="field-label">
                        Occasion <span className="font-medium normal-case tracking-normal text-faint">(optional)</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {OCCASIONS.map((o) => (
                          <button
                            key={o}
                            type="button"
                            aria-pressed={occasion === o}
                            onClick={() => setOccasion(occasion === o ? "" : o)}
                            className={chip(occasion === o)}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="mb-5">
                        <label htmlFor="f-name" className="field-label">Full name</label>
                        <input
                          type="text"
                          id="f-name"
                          autoComplete="name"
                          placeholder="e.g. Priya Shah"
                          value={form.name}
                          onChange={(e) => set("name")(e.target.value)}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "err-name" : undefined}
                          className={inputCls("name")}
                        />
                        {fieldError("name")}
                      </div>
                      <div className="mb-5">
                        <label htmlFor="f-phone" className="field-label">Phone</label>
                        <input
                          type="tel"
                          id="f-phone"
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={(e) => set("phone")(e.target.value)}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "err-phone" : undefined}
                          className={inputCls("phone")}
                        />
                        {fieldError("phone")}
                      </div>
                    </div>
                    <div className="mb-5">
                      <label htmlFor="f-email" className="field-label">Email</label>
                      <input
                        type="email"
                        id="f-email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => set("email")(e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "err-email" : undefined}
                        className={inputCls("email")}
                      />
                      {fieldError("email")}
                    </div>
                    <div className="mb-5">
                      <label htmlFor="f-notes" className="field-label">
                        Special requests <span className="font-medium normal-case tracking-normal text-faint">(optional)</span>
                      </label>
                      <textarea
                        id="f-notes"
                        rows={3}
                        maxLength={300}
                        placeholder="Allergies, Jain preparation, a quieter corner"
                        value={form.notes}
                        onChange={(e) => set("notes")(e.target.value)}
                        aria-describedby="notes-count"
                        className="field-input"
                      />
                      <p className="m-0 mt-1.5 text-right text-[12px] text-faint" id="notes-count">
                        {form.notes.length} / 300
                      </p>
                    </div>
                    {Object.keys(errors).length > 0 && (
                      <p
                        id="reserve-form-error-summary"
                        tabIndex={-1}
                        className="m-0 mb-5 border border-[#b3261e] bg-[#fff4f2] px-4 py-3 text-[14px] text-[#8f1d16]"
                      >
                        Please check the highlighted fields and try again.
                      </p>
                    )}
                  </motion.div>
                )}

                <div className="mt-8 flex items-center gap-3">
                  {step > 1 && (
                    <button type="button" onClick={goBack} className="btn-outline-dark">
                      Back
                    </button>
                  )}
                  {step < 3 ? (
                    <button type="button" onClick={goNext} className="btn-primary flex-1">
                      Continue
                    </button>
                  ) : (
                    <button type="submit" disabled={sending} className="btn-primary flex-1 disabled:cursor-wait disabled:opacity-80">
                      {sending ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="h-4 w-4 flex-none animate-spin rounded-full border-2 border-[#fff7ea]/35 border-t-[#fff7ea]"
                          />
                          Sending your request
                        </>
                      ) : (
                        "Send reservation request"
                      )}
                    </button>
                  )}
                </div>
                <p className="m-0 mt-4 text-center text-[13px] text-muted">
                  We reply to every request by phone or email. Nothing is confirmed until you hear back from us.
                </p>
              </form>
            ) : (
              <motion.div
                id="reserve-success"
                tabIndex={-1}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 0.61, 0.21, 1] }}
                className="relative overflow-hidden outline-none"
              >
                <EmberBurst />
                <p className="eyebrow-label eyebrow-start">
                  <CalendarCheck2 size={15} aria-hidden="true" /> Request received
                </p>
                <h3 className="mb-[22px] font-display text-[30px]">Thank you. We have your details.</h3>
                <dl className="m-0 mb-[22px] border-t border-line">
                  {[
                    ["Reference", reference],
                    ["Name", submitted.name],
                    ["Date", prettyDate(submitted.date)],
                    ["Time", submitted.time],
                    ["Guests", submitted.guests],
                    ...(submitted.occasion ? [["Occasion", submitted.occasion]] : []),
                    ["Confirmation to", submitted.email],
                  ].map(([dt, dd]) => (
                    <div key={dt} className="flex justify-between gap-5 border-b border-line py-3 text-[15px]">
                      <dt className="text-muted">{dt}</dt>
                      <dd className="m-0 text-right font-semibold">{dd}</dd>
                    </div>
                  ))}
                  {submitted.notes.trim() && (
                    <div className="flex justify-between gap-5 border-b border-line py-3 text-[15px]">
                      <dt className="text-muted">Requests</dt>
                      <dd className="m-0 max-w-[60%] text-right font-semibold">{submitted.notes}</dd>
                    </div>
                  )}
                </dl>
                <p className="mb-6 text-[14px] text-muted">
                  On a live site this request would reach the restaurant, who would confirm by
                  phone or email. Nothing has been booked from this showcase.
                </p>
                <button type="button" onClick={reset} className="btn-outline-dark">
                  Make another request
                </button>
              </motion.div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
