"use client";

import { useState, type FormEvent } from "react";
import { Field, fieldInput, fieldSelect } from "@/components/ui/Field";
import { Hairline } from "@/components/ui/Typography";

const btn =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[8px] border border-gd-espresso bg-gd-espresso px-7 text-[12px] tracking-[.22em] uppercase font-normal text-gd-bg transition-[background-color,border-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-gd-text hover:bg-gd-text hover:shadow-[0_8px_20px_rgba(0,0,0,.12)]";

/**
 * The site has no server, so the enquiry is sent as a ready-written WhatsApp
 * message to the team (opens WhatsApp in a new tab).
 */
export function EnquiryForm({
  whatsappNumber,
  stays,
  occasions,
  bare = false,
}: {
  whatsappNumber: string;
  stays: string[];
  occasions: string[];
  /** No background or padding of its own, for use inside a card. */
  bare?: boolean;
}) {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      "Hello The Gardenias, I'd like to enquire about a stay.",
      `Name: ${v("name")}`,
      `Phone: ${v("phone")}`,
      v("email") && `Email: ${v("email")}`,
      `Stay: ${v("stay")}`,
      `Occasion: ${v("occasion")}`,
      v("in") && `Check-in: ${v("in")}`,
      v("out") && `Check-out: ${v("out")}`,
      `Guests: ${v("adults")} adults, ${v("kids")} children`,
      v("msg") && `Note: ${v("msg")}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <div className={`relative ${bare ? "" : "fade"}`}>
      <form
        onSubmit={submit}
        className={`grid grid-cols-1 gap-[18px] transition-[opacity,translate] duration-500 sm:grid-cols-2 desk:gap-x-5 desk:gap-y-[18px] ${
          bare ? "" : "bg-gd-bg px-[22px] py-7 sm:px-10 sm:py-11 desk:p-14"
        } ${
          sent ? "pointer-events-none -translate-y-3 opacity-0" : ""
        }`}
      >
        <Field label="Name" htmlFor="f-name">
          <input id="f-name" name="name" autoComplete="name" required className={fieldInput} />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="f-phone">
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" required className={fieldInput} />
        </Field>
        <Field label="Email" htmlFor="f-email" className="sm:col-span-2">
          <input id="f-email" name="email" type="email" autoComplete="email" className={fieldInput} />
        </Field>
        <Field label="Stay" htmlFor="f-stay">
          <select id="f-stay" name="stay" className={fieldSelect}>
            <option>Help me choose</option>
            {stays.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Occasion" htmlFor="f-occ">
          <select id="f-occ" name="occasion" className={fieldSelect}>
            {occasions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Check-in" htmlFor="f-in">
          <input id="f-in" name="in" type="date" className={fieldInput} />
        </Field>
        <Field label="Check-out" htmlFor="f-out">
          <input id="f-out" name="out" type="date" className={fieldInput} />
        </Field>
        <Field label="Adults" htmlFor="f-adults">
          <select id="f-adults" name="adults" defaultValue="2" className={fieldSelect}>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </Field>
        <Field label="Children" htmlFor="f-kids">
          <select id="f-kids" name="kids" className={fieldSelect}>
            {["0", "1", "2", "3", "4", "5", "6+"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </Field>
        <Field label="Anything we should know?" htmlFor="f-msg" className="sm:col-span-2">
          <textarea
            id="f-msg"
            name="msg"
            placeholder="Arrival time, dietary needs, special occasions…"
            className={`${fieldInput} min-h-[140px] resize-y py-3`}
          />
        </Field>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2 sm:col-span-2 desk:justify-between">
          <small className="text-[14px] text-gd-muted">We confirm every booking personally. No payment online.</small>
          <button type="submit" className={btn}>
            Send enquiry
          </button>
        </div>
      </form>

      <div
        aria-live="polite"
        className={`absolute inset-0 flex flex-col items-center justify-center gap-4 text-center transition-[opacity,translate,visibility] delay-200 duration-700 ${
          sent ? "visible opacity-100" : "invisible translate-y-4 opacity-0"
        }`}
      >
        {sent && (
          <>
            <Hairline />
            <h3 className="text-[clamp(28px,3.6vw,38px)]">Thank you</h3>
            <p className="max-w-[40ch] text-gd-muted">Your note is ready in WhatsApp. Press send there and we’ll be in touch shortly.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-2 text-[12px] tracking-[.22em] uppercase text-gd-espresso">
              Send another →
            </button>
          </>
        )}
      </div>
    </div>
  );
}
