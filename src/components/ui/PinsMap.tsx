"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

export type MapPin = {
  name: string;
  /** Shown on the pin under the name, e.g. the nightly price. */
  label: string;
  lat: number;
  lng: number;
  /** Stay page the pin's popup links to. */
  href: string;
  type: string;
  area: string;
  cover: string | null;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * OpenStreetMap map with a pin per home and the Golden Temple as a landmark.
 * Same look as the All stays map; Leaflet loads in the browser only.
 */
export function PinsMap({
  pins,
  landmark,
  zoom,
  namesFirst = false,
}: {
  pins: MapPin[];
  landmark: { lat: number; lng: number };
  /** Fixed zoom centred on the first pin (stay pages); otherwise fit every pin. */
  zoom?: number;
  /** Show each stay's name on its pin and reveal the price on hover (default: price, name on hover). */
  namesFirst?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let map: import("leaflet").Map | null = null;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !box.current) return;
      map = L.map(box.current, { zoomControl: false, scrollWheelZoom: false });
      L.control.zoom({ position: "bottomright" }).addTo(map);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);
      L.marker([landmark.lat, landmark.lng], {
        icon: L.divIcon({ className: "pin-wrap", html: '<div class="lm"><i></i><span>Golden Temple</span></div>', iconSize: undefined }),
        interactive: false,
        zIndexOffset: -100,
      }).addTo(map);
      pins.forEach((p) => {
        const mk = L.marker([p.lat, p.lng], {
          icon: L.divIcon({
            className: "pin-wrap",
            html: namesFirst
              ? `<div class="pin pin-name"><span>${esc(p.name)}</span><b>${esc(p.label)}</b></div>`
              : `<div class="pin${zoom ? " on" : ""}"><b>${esc(p.name)}</b><span>${esc(p.label)}</span></div>`,
            iconSize: undefined,
          }),
        }).addTo(map!);
        const photo = p.cover ? `<div class="pop-ph"><img src="${esc(p.cover)}" alt=""></div>` : '<div class="pop-ph ph"></div>';
        mk.bindPopup(
          `<a class="pop-card" href="${esc(p.href)}">${photo}<div class="pop-b"><span>${esc(p.type)} · ${esc(p.area)}</span><b>${esc(
            p.name,
          )}</b><em>${esc(p.label)}</em></div></a>`,
          { offset: [0, -40], autoPanPadding: [40, 40] },
        );
      });
      if (zoom && pins[0]) {
        map.setView([pins[0].lat, pins[0].lng], zoom);
      } else {
        map.fitBounds(
          L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number])).extend([landmark.lat, landmark.lng]),
          { padding: [60, 60] },
        );
      }
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
    // Pins are fixed for the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={box} className="h-full w-full" />;
}
