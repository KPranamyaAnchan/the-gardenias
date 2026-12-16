"use client";

import { useState } from "react";
import { Field, fieldInput, fieldSelect } from "@/components/ui/Field";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const btn =
  "inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[8px] px-7 text-[12px] tracking-[.22em] uppercase font-normal transition-[background-color,color,border-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,.12)] [&_svg]:size-[18px]";

/**
 * Enquiry card beside the description: dates and guests give a rough total, and
 * the WhatsApp button opens a message with those details filled in.
 */
export function BookingCard({
  stayName,
  price: basePrice,
  rates,
  maxGuests,
  whatsappNumber,
  phoneHref,
}: {
  stayName: string;
  price: number;
  /** Several ways to book (e.g. whole villa or one room): adds a choice that sets the nightly price. */
  rates?: { label: string; price: number }[];
  maxGuests: number;
  whatsappNumber: string;
  phoneHref: string;
}) {
  const [ci, setCi] = useState("");
  const [co, setCo] = useState("");
  const [guests, setGuests] = useState(Math.min(2, maxGuests));
  const [rateIdx, setRateIdx] = useState(0);
  const rate = rates?.[rateIdx];
  const price = rate ? rate.price : basePrice;

  const nights = ci && co ? Math.round((Date.parse(co) - Date.parse(ci)) / 86_400_000) : 0;
  const msg = [
    `Hello The Gardenias, I'd like to enquire about ${stayName}.`,
    rate ? `Option: ${rate.label}` : "",
    nights > 0 ? `Dates: ${ci} to ${co} (${nights} ${nights === 1 ? "night" : "nights"})` : "",
    `Guests: ${guests}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <aside className="fade flex flex-col gap-[18px] rounded-[14px] bg-gd-sand px-[26px] py-8 desk:sticky desk:top-28 desk:px-8 desk:py-9">
      <span className="text-[14px] tracking-[.28em] uppercase text-gd-muted">Enquire</span>
      <div className="font-display text-[30px] leading-none text-gd-text">
        {fmt(price)}
        <small className="ml-1.5 font-body text-[13px] text-gd-muted">/ night</small>
      </div>
      {rates && (
        <Field label="Stay" htmlFor="rt">
          <select id="rt" value={rateIdx} onChange={(e) => setRateIdx(Number(e.target.value))} className={fieldSelect}>
            {rates.map((r, k) => (
              <option key={r.label} value={k}>
                {r.label} · {fmt(r.price)}
              </option>
            ))}
          </select>
        </Field>
      )}
      <div className="grid grid-cols-2 gap-2.5">
        <Field label="Check-in" htmlFor="ci">
          <input id="ci" type="date" value={ci} onChange={(e) => setCi(e.target.value)} className={fieldInput} />
        </Field>
        <Field label="Check-out" htmlFor="co">
          <input id="co" type="date" value={co} min={ci || undefined} onChange={(e) => setCo(e.target.value)} className={fieldInput} />
        </Field>
      </div>
      <Field label="Guests" htmlFor="gs">
        <select id="gs" value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={fieldSelect}>
          {Array.from({ length: maxGuests }, (_, k) => k + 1).map((g) => (
            <option key={g} value={g}>
              {g} {g === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </Field>
      <div className="flex justify-between border-t border-gd-tint pt-3.5 text-[14px] text-gd-muted">
        <span>{nights > 0 ? `${fmt(price)} × ${nights} ${nights === 1 ? "night" : "nights"}` : "Select your dates"}</span>
        {nights > 0 && <b className="font-normal text-gd-text">{fmt(price * nights)}</b>}
      </div>
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} border border-gd-espresso bg-gd-espresso text-gd-bg hover:border-gd-text hover:bg-gd-text hover:text-gd-bg`}
      >
        <WhatsAppIcon />
        Enquire on WhatsApp
      </a>
      <a href={`tel:${phoneHref}`} className={`${btn} border border-gd-espresso text-gd-espresso hover:bg-gd-espresso hover:text-gd-bg`}>
        <PhoneIcon />
        Call us
      </a>
      <p className="text-center text-[13px] text-gd-muted">No payment online. We confirm every booking personally.</p>
    </aside>
  );
}
