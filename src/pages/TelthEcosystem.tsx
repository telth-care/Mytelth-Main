import { Award, CreditCard, Leaf, ShoppingCart, ShoppingBag, Smartphone, Stethoscope, Users, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/telth-logo.png";
import { Btn, Container, Reveal, Section } from "../components/ui";
import { EXTERNAL, ROUTES } from "../lib/links";
import suiteTPayImage from "../assets/Container-2.png";
import suiteTCarePayImage from "../assets/Container-3.png";
import suiteTMartImage from "../assets/Container-4.png";
import suiteGoldRewardsImage from "../assets/Container-1.png";
import suiteNatlifeImage from "../assets/Container-5.png";
import tDocCardArtwork from "../assets/T DOC.png";
import tCareCardArtwork from "../assets/T care.png";
import cmCcmCardArtwork from "../assets/CMCCM.png";
import telthMartCardArtwork from "../assets/Telth mart.png";

const ORBIT = [
  { icon: ShoppingBag, title: "T-MART", sub: "E-Commerce Market", pos: "left-[4%] top-[20%]" },
  { icon: Smartphone, title: "Patient App", sub: "Book & consult", pos: "left-[24%] top-[48%]" },
  { icon: Users, title: "CM & CCM", sub: "Coordinate care", pos: "right-[23%] top-[20%]" },
  { icon: Stethoscope, title: "Physician App", sub: "Consult & manage", pos: "right-[3%] top-[48%]", to: ROUTES.tdoc },
];

const PRODUCTS = [
  { n: "01", title: "T-DOC App", text: "A dedicated digital platform designed to help physicians connect, manage and participate in the Telth healthcare ecosystem.", img: tDocCardArtwork, to: ROUTES.tdoc, cta: "Explore T-DOC App", button: "linear-gradient(90deg,#166b6b,#119c8e)" },
  { n: "02", title: "T-Care App", text: "A patient-focused digital experience connecting users with their healthcare journey through the Telth ecosystem.", img: tCareCardArtwork, to: EXTERNAL.playstore, cta: "Explore T-Care App", button: "linear-gradient(90deg,#8e467f,#e76ba7)" },
  { n: "03", title: "Care Manager / Collaborative Care Manager App", text: "Digital tools supporting care coordination, collaboration and communication across the healthcare ecosystem.", img: cmCcmCardArtwork, to: ROUTES.cmccm, cta: "Explore CM / CCM", button: "linear-gradient(90deg,#303b9d,#6855e8)" },
  { n: "04", title: "Telth Mart", text: "A marketplace bringing healthcare and medical-related products into the Telth ecosystem for patients and providers.", img: telthMartCardArtwork, to: EXTERNAL.tmart, cta: "Explore T-Mart", button: "linear-gradient(90deg,#806342,#e7a52f)" },
];

const SUITE = [
  { icon: CreditCard, name: "T Pay", img: suiteTPayImage, sub: "Payments through participating payment partners", tile: "from-sky-100 to-blue-200", dot: "bg-sky-700" },
  { icon: Wallet, name: "T Care Pay", img: suiteTCarePayImage, sub: "Care Plan linked services and payment journeys", tile: "from-violet-100 to-purple-200", dot: "bg-violet-600" },
  { icon: ShoppingCart, name: "Telth Mart", img: suiteTMartImage, sub: "Health, wellness and lifestyle marketplace", tile: "from-cyan-100 to-teal-200", dot: "bg-cyan-600" },
  { icon: Award, name: "T Gold Rewards", img: suiteGoldRewardsImage, sub: "Rewards across eligible participating services", tile: "from-amber-100 to-yellow-200", dot: "bg-amber-600" },
  { icon: Leaf, name: "Natlife", img: suiteNatlifeImage, sub: "Natural products and product traceability", tile: "from-green-100 to-emerald-200", dot: "bg-green-600" },
];

export default function TelthEcosystem() {
  return (
    <>
      {/* Ecosystem overview */}
      <section className="relative isolate overflow-hidden bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute -left-[8%] top-[20%] h-16 w-[58%] -rotate-[5deg] rounded-[50%] bg-gradient-to-r from-blue-100/75 via-indigo-50/50 to-transparent sm:h-24" />
        <Container className="relative grid min-h-[420px] items-center gap-10 py-12 sm:min-h-[480px] sm:py-16 lg:min-h-[470px] lg:grid-cols-[.95fr_1.05fr] lg:gap-8 lg:py-14">
          <div className="relative z-10 max-w-[560px]">
            <Reveal><p className="font-serif text-[12px] font-semibold uppercase tracking-[0.11em] text-brand sm:text-[13px]">Telth Ecosystem</p></Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 font-serif text-[31px] font-medium leading-[1.35] text-[#111827] sm:text-[36px] lg:text-[38px]">
                One Intelligent Ecosystem.<br />Connected Care.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-[500px] text-[13px] leading-[1.9] text-[#252525] sm:text-[14px]">
                TELTH brings together people, healthcare professionals, connected technologies, care services and health-focused commerce in one coordinated ecosystem—designed to support a more connected healthcare journey.
              </p>
            </Reveal>
          </div>

          <Reveal dir="zoom" delay={120}>
            <div className="relative mx-auto aspect-[1.65/1] w-full max-w-[590px]">
              <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-violet-300/55 blur-[55px] sm:blur-[72px]" />
              <div aria-hidden="true" className="ecosystem-orbit-glow absolute left-1/2 top-1/2 h-[76%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
              <div className="ecosystem-logo-pulse absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-20 sm:w-20">
                <img src={logo} alt="Telth" className="h-14 w-14 object-contain brightness-0 invert sm:h-[68px] sm:w-[68px]" />
              </div>
              {ORBIT.map((o, i) => {
                const bubble = (
                  <div className="ecosystem-orbit-node rounded-full border border-white/85 bg-white/55 px-2 py-2.5 text-center shadow-[0_8px_28px_rgba(116,64,201,.12)] backdrop-blur-sm transition duration-300 hover:bg-white/85 sm:px-2.5 sm:py-3" style={{ animationDelay: `${i * 180}ms` }}>
                    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-brand sm:h-8 sm:w-8">
                      <o.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-1 font-sans text-[10px] font-bold leading-tight text-slate-800 sm:text-[11px]">{o.title}</p>
                    <p className="text-[8px] leading-tight text-slate-600 sm:text-[9px]">{o.sub}</p>
                  </div>
                );
                const position = `absolute z-20 ${o.pos} w-[86px] sm:w-[100px]`;
                return o.to ? (
                  <Link key={o.title} to={o.to} aria-label="Open the T-Doc physician app page" className={`${position} rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand`}>
                    {bubble}
                  </Link>
                ) : (
                  <div key={o.title} className={position}>{bubble}</div>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Four connected care applications */}
      <Section className="py-5 sm:py-6 lg:py-8">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="ecosystem-solutions-panel relative isolate overflow-hidden rounded-[22px] px-4 py-6 sm:rounded-[26px] sm:px-6 sm:py-7 lg:px-7 lg:py-6">
          <div aria-hidden="true" className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full border border-white/35 bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-8 h-28 w-28 rounded-full border border-white/35 bg-[#274980]/15" />
          <Reveal className="relative mx-auto max-w-[1220px] rounded-[18px] border border-white/70 bg-white/30 px-5 py-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.4)] backdrop-blur-sm sm:rounded-[22px] sm:px-8 sm:py-6 lg:px-10 lg:py-5">
            <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.1em] text-[#102744] sm:text-[12px]">Core Solutions</p>
            <h2 className="mt-2 font-serif text-[22px] font-semibold text-[#10233f] sm:text-[26px] lg:text-[29px]">Built for Every Side of Care</h2>
            <p className="mx-auto mt-3 max-w-[760px] text-[12px] leading-[1.7] text-[#172d4b] sm:text-[13px] lg:text-[14px]">
              TELTH is a global healthcare technology and services ecosystem dedicated to transforming reactive, hospital-centric healthcare into predictive, preventive, precise, personalized and continuous smart care.
            </p>
          </Reveal>

          <div className="relative mx-auto mt-4 grid max-w-[1040px] gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:gap-x-5 lg:gap-y-4">
            {PRODUCTS.map((p, i) => {
              const card = (
                <article className="card-hover group flex h-full flex-col overflow-hidden rounded-[12px] border border-white/70 bg-white shadow-[0_8px_22px_rgba(24,47,88,.16)] sm:rounded-[14px]">
                  <div className="img-zoom relative isolate h-[155px] overflow-hidden sm:h-[175px] lg:h-[195px]">
                    <img src={p.img} alt={`${p.title} application preview`} loading="eager" decoding="async" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]" />
                  </div>
                  <div className="flex min-h-[145px] flex-1 flex-col px-4 pb-4 pt-3 sm:min-h-[160px] sm:px-4 sm:pb-4 sm:pt-3 lg:min-h-[178px] lg:px-5 lg:pb-5">
                    <h3 className="font-serif text-[15px] font-semibold leading-snug text-[#14213a] sm:text-[17px] lg:text-[19px]">{p.title}</h3>
                    <p className="mt-1.5 flex-1 text-[10px] leading-[1.6] text-[#252525] sm:text-[11px] lg:text-[12px]">{p.text}</p>
                    {p.to.startsWith("http") ? (
                      <a href={p.to} target="_blank" rel="noopener noreferrer" style={{ backgroundImage: p.button }} className="mt-3 inline-flex min-h-[36px] items-center justify-center rounded-[6px] px-4 text-[11px] font-medium text-white shadow-sm transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-[42px] lg:text-[12px]">
                        {p.cta}
                      </a>
                    ) : (
                      <Link to={p.to} style={{ backgroundImage: p.button }} className="mt-3 inline-flex min-h-[36px] items-center justify-center rounded-[6px] px-4 text-[11px] font-medium text-white shadow-sm transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-[42px] lg:text-[12px]">
                        {p.cta}
                      </Link>
                    )}
                  </div>
                </article>
              );
              return <Reveal key={p.title} delay={(i % 2) * 90} className="h-full">{card}</Reveal>;
            })}
          </div>
        </div>
        </div>
      </Section>

      {/* Connected commerce and wellbeing products */}
      <Section className="py-12 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <Reveal className="text-center">
            <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">Telth Ecosystem</p>
            <h2 className="mt-2 font-serif text-[24px] font-medium text-[#111827] sm:text-[28px]">Everything Healthcare, All in One Place</h2>
            <p className="mx-auto mt-2 max-w-[600px] text-[12px] leading-[1.7] text-[#424957] sm:text-[13px]">
              A unified suite of products designed for modern healthcare payments, marketplace, rewards, and wellness traceability.
            </p>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-[1120px] grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-5">
            {SUITE.map((s, i) => (
              <Reveal key={s.name} delay={i * 60} className="h-full">
                <article className="card-hover group h-full overflow-hidden rounded-[14px] border border-slate-200/80 bg-white shadow-[0_5px_14px_rgba(21,39,68,.12)] sm:rounded-[16px]">
                  <div className={`img-zoom relative aspect-[1.15/1] overflow-hidden bg-gradient-to-br ${s.tile}`}>
                    <img src={s.img} alt={`${s.name} illustration`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <div className="px-3 py-3 sm:px-3.5 sm:py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${s.dot}`}><s.icon className="h-3 w-3" aria-hidden="true" /></span>
                      <h3 className="font-serif text-[12px] font-semibold leading-tight text-[#15213b] sm:text-[13px]">{s.name}</h3>
                    </div>
                    <p className="mt-1.5 text-[10px] leading-[1.45] text-[#52627c] sm:text-[11px]">{s.sub}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Product calls to action */}
      <Section className="pt-2 pb-12 sm:pb-16 lg:pb-20">
        <Container className="max-w-[1120px]">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {[
              { title: "Explore T Mart", text: "Discover health, wellness and lifestyle products.", cta: "Explore T-Mart", to: EXTERNAL.tmart },
              { title: "Discover NatLife", text: "Explore natural products and available origin information.", cta: "Explore Natlife", to: EXTERNAL.natlife },
            ].map((c, i) => (
              <Reveal key={c.title} dir="zoom" delay={i * 100}>
                <div className="ecosystem-cta relative flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-[20px] px-5 py-8 text-center text-[#10264b] sm:min-h-[210px] sm:rounded-[24px] sm:px-7">
                  <div aria-hidden="true" className="absolute -left-9 -top-9 h-24 w-24 rounded-full border border-white/35 bg-white/10" />
                  <div aria-hidden="true" className="absolute -bottom-10 -right-8 h-24 w-24 rounded-full border border-white/35 bg-[#274980]/15" />
                  <p className="relative font-serif text-[10px] font-semibold uppercase tracking-[0.12em]">Get Started</p>
                  <h2 className="relative mt-2 font-serif text-[21px] font-medium sm:text-[23px]">{c.title}</h2>
                  <p className="relative mt-2 max-w-[290px] text-[12px] leading-[1.55] sm:text-[13px]">{c.text}</p>
                  <div className="relative mt-4"><Btn to={c.to} className="!min-h-[38px] !rounded-[7px] !px-5 !text-[11px]">{c.cta}</Btn></div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
