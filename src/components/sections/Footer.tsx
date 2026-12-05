import { contact, footer } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ReplaceTag } from "@/components/ui/Typography";

const heading = "mb-3 text-[11px] tracking-[.24em] uppercase font-normal text-gd-bg";
const list = "flex flex-col gap-1.5 text-[15px]";

export function Footer() {
  return (
    <footer id="contact" className="bg-gd-espresso pt-16 pb-7 text-gd-sand">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-[1.4fr_1fr_1fr] desk:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo className="w-40 text-gd-bg" />
            <p className="mt-2.5 max-w-[32ch] text-[15px]">{footer.tagline}</p>
          </div>
          <div>
            <h4 className={heading}>Stays</h4>
            <ul className={list}>
              {footer.stays.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={heading}>Visit</h4>
            <ul className={list}>
              {footer.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <ReplaceTag onDark />
              </li>
            </ul>
          </div>
          <div>
            <h4 className={heading}>Contact</h4>
            <ul className={list}>
              <li>{contact.phoneDisplay}</li>
              <li>{contact.email}</li>
              <li>{contact.instagram}</li>
              <li>
                <ReplaceTag onDark />
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-2 border-t border-[rgba(246,239,229,.2)] pt-5 text-[12px] tracking-[.08em] text-gd-sand">
          <span>{footer.copyright}</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}
