import { allStaysHref, contact, footer, navLinks, stayHref, stays } from "@/content/site";
import { withBasePath } from "@/lib/basePath";
import { InstagramIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";

const heading = "mb-3 text-[11px] tracking-[.24em] uppercase font-normal text-gd-bg";
const list = "flex flex-col gap-1.5 text-[16px]";
// Footer links keep the footer text colour.
const link = "text-inherit transition-colors duration-300 hover:text-gd-bg";

export function Footer() {
  return (
    <footer id="contact" className="bg-gd-espresso pt-[42px] pb-[21px] text-gd-sand">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-9 sm:grid-cols-[1.4fr_1fr_1fr] desk:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <Logo className="w-40 text-gd-bg" />
            <p className="mt-2.5 max-w-[32ch] text-[16px]">{footer.tagline}</p>
          </div>
          <div>
            <h4 className={heading}>Stays</h4>
            <ul className={list}>
              {stays.map((s) => (
                <li key={s.slug}>
                  <a href={withBasePath(stayHref(s.slug))} className={link}>
                    {s.name}
                  </a>
                </li>
              ))}
              <li>
                <a href={withBasePath(allStaysHref)} className={link}>
                  All properties
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className={heading}>Explore</h4>
            <ul className={list}>
              {navLinks
                .filter((l) => l.label !== "Stays")
                .map((l) => (
                  <li key={l.label}>
                    <a href={withBasePath(l.href.replace(/#.*$/, ""))} className={link}>
                      {l.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h4 className={heading}>Visit</h4>
            <ul className={list}>
              {footer.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={heading}>Contact</h4>
            <ul className={list}>
              <li>
                <a href={`tel:${contact.phoneHref}`} className={link}>
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={link}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${contact.instagram}`}
                  className={`${link} inline-flex pt-1`}
                >
                  <InstagramIcon className="size-[22px]" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-2 border-t border-[rgba(246,239,229,.2)] pt-5 text-[12px] tracking-[.08em] text-gd-sand">
          <span>{footer.copyright}</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}
