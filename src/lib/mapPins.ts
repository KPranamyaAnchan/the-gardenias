import { hasPublicFile } from "@/components/ui/Photo";
import type { MapPin } from "@/components/ui/PinsMap";
import { stayHref, type Stay } from "@/content/site";
import { withBasePath } from "@/lib/basePath";

/** Map pin for a stay: name, nightly price and a popup linking to its page. Build time only. */
export function stayPin(s: Stay): MapPin {
  const cover = s.photos.find((p) => hasPublicFile(p));
  return {
    name: s.name,
    label: `₹${s.price.toLocaleString("en-IN")} / night`,
    lat: s.lat,
    lng: s.lng,
    href: withBasePath(stayHref(s.slug)),
    type: s.type,
    area: s.area,
    cover: cover ? withBasePath(cover) : null,
  };
}
