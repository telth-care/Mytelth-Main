import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import logo from "../assets/Layer 2.png";
import { EXTERNAL, FOOTER_COLUMNS, LEGAL, ROUTES, isExternal } from "../lib/links";

const linkCls = "foot-link font-open text-[14px] leading-[22px] text-slate-200/90 sm:text-[15px]";

export default function Footer() {
  return (
    <footer className="relative mt-0 overflow-hidden bg-[linear-gradient(134deg,#0A1628_0%,#163159_48%,#244E8E_100%)] text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-8 px-5 py-10 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_0.8fr] lg:gap-12 lg:px-12 lg:py-11">
        <div>
          <Link to={ROUTES.home} aria-label="Telth – home" className="inline-block">
            <img
              src={logo}
              alt="Telth logo"
              className="h-10 w-auto sm:h-11 lg:h-12"
            />
          </Link>
          <p className="mt-4 max-w-[420px] font-open text-[14px] leading-[1.65] text-slate-200/90 sm:text-[15px]">
            One intelligent ecosystem for every stage of care. Connecting healthcare for a better tomorrow.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              { label: "X", href: EXTERNAL.x, Icon: Twitter },
              { label: "LinkedIn", href: EXTERNAL.linkedin, Icon: Linkedin },
              { label: "Instagram", href: "https://www.instagram.com/telth_healthcare/", Icon: Instagram },
              { label: "YouTube", href: "https://www.youtube.com/@Telth-care", Icon: Youtube },
              { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61594952639658", Icon: Facebook },
            ].map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Telth on ${label}`}
                className="flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/10 bg-white/[0.07] text-slate-100 transition-all hover:-translate-y-0.5 hover:bg-white/20">
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="font-franklin text-[16px] font-bold tracking-[0.02em] !text-white sm:text-[17px]">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {isExternal(l.to) ? (
                    <a href={l.to} target="_blank" rel="noopener noreferrer" className={linkCls}>{l.label}</a>
                  ) : (
                    <Link to={l.to} className={linkCls}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12 lg:py-4">
          <p className="shrink-0 font-open text-[13px] text-slate-300">
            © {new Date().getFullYear()} Telth · myTelth.com · All rights reserved
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 md:justify-end">
            {LEGAL.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="font-open text-[13px] text-slate-300 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
