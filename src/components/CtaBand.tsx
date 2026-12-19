import type { ReactNode } from "react";
import { Btn, Reveal } from "./ui";
import { IMG } from "../assets/slots";

type Action = { label: string; to?: string };

/** Dark call-to-action card used at the bottom of every content page. */
export default function CtaBand({
  title,
  text,
  primary,
  secondary,
  bg = IMG.ctaAurora,
  eyebrow,
  appearance = "standard",
  wide = false,
  children,
}: {
  title: ReactNode;
  text?: ReactNode;
  primary: Action;
  secondary?: Action;
  bg?: string;
  eyebrow?: ReactNode;
  appearance?: "standard" | "technology";
  wide?: boolean;
  children?: ReactNode;
}) {
  const technology = appearance === "technology";
  return (
    <div className={`mx-auto w-full px-3 py-12 sm:px-6 sm:py-16 ${wide ? "max-w-[1280px]" : technology ? "max-w-[1100px]" : "max-w-[1280px]"}`}>
      <Reveal dir="zoom">
        <div className={`cta-card relative overflow-hidden text-center ${technology ? `rounded-[24px] bg-[radial-gradient(ellipse_at_50%_20%,#a9d0ff_0%,#7eacec_55%,#385a98_100%)] px-6 ${wide ? "py-12 sm:rounded-[30px] sm:px-12 sm:py-16" : "py-9 sm:rounded-[30px] sm:px-12 sm:py-10"} shadow-[0_18px_46px_-30px_rgba(36,75,142,.55)]` : "rounded-[24px] bg-[linear-gradient(135deg,#0F172A_0%,#1E3A5F_50%,#0F172A_100%)] px-6 py-14 sm:rounded-[32px] sm:px-12 sm:py-20"}`}>
          {!technology && <img src={bg} alt="" aria-hidden="true" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="bg-drift pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80" />}
          {!technology && <>
            <div className="pointer-events-none absolute -left-10 bottom-0 h-60 w-60 animate-floatAlt rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 top-0 h-60 w-60 animate-float rounded-full bg-brand/30 blur-3xl" />
          </>}
          {technology && <>
            <span aria-hidden="true" className="pointer-events-none absolute -left-8 -top-9 h-24 w-24 rounded-full border border-white/25" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-9 -right-6 h-24 w-24 rounded-full border border-white/25" />
            <span aria-hidden="true" className="pointer-events-none absolute left-[18%] top-[44%] h-8 w-8 rounded-full border border-white/35" />
            <span aria-hidden="true" className="pointer-events-none absolute right-[19%] top-[44%] h-8 w-8 rounded-full border border-white/35" />
          </>}
          <div className="relative mx-auto max-w-[800px]">
            {eyebrow && <p className={`mb-2 font-franklin text-[12px] font-semibold uppercase tracking-[.14em] ${technology ? "text-[#173963]" : "text-sky-300"}`}>{eyebrow}</p>}
            <h2 className={`mx-auto text-balance font-franklin leading-[1.2] ${technology ? "max-w-[650px] text-[24px] font-semibold !text-[#0d2d51] sm:text-[28px] lg:text-[30px]" : "text-[28px] font-bold !text-white sm:text-[40px] lg:text-[50px]"}`}>{title}</h2>
            {text && <p className={`mx-auto mt-4 max-w-[680px] leading-[1.6] ${technology ? "text-[15px] text-[#183b62] sm:text-[16px]" : "text-[15.5px] text-slate-300 sm:text-[18px]"}`}>{text}</p>}
            {children}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-3">
              <Btn to={primary.to} className={technology ? "min-h-[48px] rounded-[10px] px-7 text-[13px]" : ""}>{primary.label}</Btn>
              {secondary && (
                <Btn to={secondary.to} variant={technology ? "white" : "ghostLight"} className={technology ? "min-h-[48px] rounded-[10px] px-7 text-[13px] text-brand" : ""}>
                  {secondary.label}
                </Btn>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
