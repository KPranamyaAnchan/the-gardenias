"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import type { StayCardData } from "./AllStays";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Props = {
  stays: StayCardData[];
  visible: boolean[];
  active: number | null;
  onHover: (i: number, on: boolean) => void;
  /** A stay was chosen from a map popup (closes the map on mobile). */
  onPick: () => void;
  landmark: { lat: number; lng: number };
  /** Changes when the map's container is shown or hidden, so Leaflet can re-measure. */
  resizeKey: unknown;
};

/**
 * OpenStreetMap map with a price pin per stay and the Golden Temple as a landmark.
 * Leaflet is loaded in the browser only (it needs `window`).
 */
export function StaysMap({ stays, visible, active, onHover, onPick, landmark, resizeKey }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<Leaflet.Map | null>(null);
  const L = useRef<typeof Leaflet | null>(null);
  const markers = useRef<Leaflet.Marker[]>([]);
  // Set once Leaflet has loaded and the pins exist, so highlight/filter effects re-run then.
  const [ready, setReady] = useState(false);
  // Latest callbacks, so the markers created once always call the current ones.
  const cb = useRef({ onHover, onPick });
  useEffect(() => {
    cb.current = { onHover, onPick };
  });

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const lib = (await import("leaflet")).default;
      if (cancelled || !box.current || map.current) return;
      L.current = lib;
      const m = lib.map(box.current, { zoomControl: false, scrollWheelZoom: true });
      map.current = m;
      lib.control.zoom({ position: "bottomright" }).addTo(m);
      lib
        .tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
          maxZoom: 19,
        })
        .addTo(m);
      lib
        .marker([landmark.lat, landmark.lng], {
          icon: lib.divIcon({
            className: "pin-wrap",
            html: '<div class="lm"><i></i><span>Golden Temple</span></div>',
            iconSize: undefined,
          }),
          interactive: false,
          zIndexOffset: -100,
        })
        .addTo(m);

      markers.current = stays.map((s, i) => {
        const mk = lib
          .marker([s.lat, s.lng], {
            icon: lib.divIcon({
              className: "pin-wrap",
              html: `<div class="pin"><b>${esc(s.name)}</b><span>${s.from ? "from " : ""}${fmt(s.price)}</span></div>`,
              iconSize: undefined,
            }),
          })
          .addTo(m);
        const photo = s.cover
          ? `<div class="pop-ph"><img src="${esc(s.cover)}" alt=""></div>`
          : '<div class="pop-ph ph"></div>';
        mk.bindPopup(
          `<a class="pop-card" href="${esc(s.slug)}/">${photo}<div class="pop-b"><span>${esc(s.type)} · ${esc(
            s.area,
          )}</span><b>${esc(s.name)}</b><em>${s.from ? "From " : ""}${fmt(s.price)} / night · Sleeps ${s.sleeps}</em></div></a>`,
          { offset: [0, -40], autoPanPadding: [40, 40] },
        );
        mk.on("mouseover", () => cb.current.onHover(i, true));
        mk.on("mouseout", () => cb.current.onHover(i, false));
        return mk;
      });

      box.current.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).closest(".pop-card")) cb.current.onPick();
      });

      m.fitBounds(
        lib.latLngBounds(stays.map((s) => [s.lat, s.lng] as [number, number])).extend([landmark.lat, landmark.lng]),
        { padding: [80, 80] },
      );
      setReady(true);
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
    // The stays list and landmark are fixed for the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter: show only matching pins and fly to them.
  useEffect(() => {
    const m = map.current;
    const lib = L.current;
    if (!m || !lib) return;
    const ids: number[] = [];
    markers.current.forEach((mk, i) => {
      if (visible[i]) {
        ids.push(i);
        if (!m.hasLayer(mk)) mk.addTo(m);
      } else if (m.hasLayer(mk)) m.removeLayer(mk);
    });
    if (!ids.length) return;
    const b = lib.latLngBounds(ids.map((i) => [stays[i].lat, stays[i].lng] as [number, number]));
    b.extend([landmark.lat, landmark.lng]);
    m.flyToBounds(b, { padding: [80, 80], duration: 0.9, maxZoom: 14 });
  }, [ready, visible, stays, landmark]);

  // Highlight the hovered stay's pin, and pan to it if it is off screen.
  useEffect(() => {
    const m = map.current;
    markers.current.forEach((mk, i) => {
      const on = i === active;
      mk.getElement()?.querySelector(".pin")?.classList.toggle("on", on);
      mk.setZIndexOffset(on ? 1000 : 0);
      if (on && m && !m.getBounds().pad(-0.1).contains(mk.getLatLng())) {
        m.panTo(mk.getLatLng(), { animate: true, duration: 0.6 });
      }
    });
  }, [ready, active]);

  // Re-measure after the mobile map slides in or out, and on window resize.
  useEffect(() => {
    const t = setTimeout(() => map.current?.invalidateSize(), 350);
    return () => clearTimeout(t);
  }, [resizeKey]);
  useEffect(() => {
    const r = () => map.current?.invalidateSize();
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);

  return <div ref={box} className="size-full" />;
}
