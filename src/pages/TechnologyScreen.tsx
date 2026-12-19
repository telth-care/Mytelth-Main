import { ArrowRight, Check, Database, Activity, Brain, Building2, House, Infinity as InfinityIcon } from "lucide-react";
import CtaBand from "../components/CtaBand";
import { Btn, Container, Eyebrow, Reveal, Section, SectionTitle } from "../components/ui";
import { IMG } from "../assets/slots";
import { ROUTES } from "../lib/links";
import technologyHero from "../assets/technology.png";
import connectedTechnologyArtwork from "../assets/ConnectedTechnology.png";
import connectedScreeningArtwork from "../assets/connectedScreening.png";
import connectedCareArtwork from "../assets/conneectedcare.png";
import smarterWayArtwork from "../assets/smarterway.png";

const STATS = [
  { v: "4", a: "Core", b: "Technology Pillars" },
  { v: "6", a: "Real-World", b: "Care Models" },
  { v: "360°", a: "", b: "Connected Health View" },
  { v: "1", a: "Unified", b: "Ecosystem" },
];

const PILLARS = [
  { tag: "G Med ID", title: "Your Health. Connected Over Time.", text: "A secure digital health identity designed to keep your health information connected across your healthcare journey.", points: ["Longitudinal health record", "Access your health information when needed", "Patient-controlled data"] },
  { tag: "TWBAN & Monitoring Devices", title: "Connected Devices. Better Health Awareness.", text: "Telth connects compatible health-monitoring devices to help capture meaningful health information and support continuous care.", points: ["Diabetes monitoring", "Heart and vital-sign monitoring", "Connected health devices"] },
  { tag: "P³DSC", title: "Turning Health Data Into Meaningful Care.", text: "Telth's intelligent data and workflow technology helps bring together health information, measurements and care workflows to support more informed healthcare.", chips: ["Predictive", "Precise", "Point-of-Care", "Data-Driven", "Smart Care"] },
  { tag: "Telth Hubs & Kiosks", title: "Healthcare Technology, Where People Need It.", text: "Telth brings connected healthcare technology into communities through AI Kiosks, Health Hubs and specialised care facilities.", chips: ["Telth AI Kiosk", "Basic AI Health Hub", "Advanced AI Health Hub", "AI Multispecialty Hub", "Telth Diagnostic Hub"] },
];

const DEPLOY = [
  { tag: "Telth AI Kiosk", title: "Connected Screening, Wherever People Need It.", text: "Compact technology designed to bring accessible health screening closer to communities.", img: connectedScreeningArtwork },
  { tag: "Care@Home", title: "Connected Care, Delivered at Home.", text: "Technology and Care Manager support that help extend healthcare beyond traditional facilities and into the home.", img: connectedCareArtwork },
  { tag: "Telth AI Health Hubs", title: "A Smarter Way to Bring Care Together.", text: "Connected healthcare environments combining technology, health examination and care services.", img: smarterWayArtwork },
  { tag: "Multispecialty Hubs", title: "More Healthcare Under One Roof.", text: "Connected facilities designed to bring multiple healthcare services and specialists closer to the community.", img: IMG.techHub },
  { tag: "Eterna Medical Aesthetics", title: "Technology-Enabled Aesthetics & Wellness.", text: "Modern technology-supported aesthetics and wellness services delivered by appropriately qualified professionals.", img: IMG.techAesthetics },
  { tag: "Eterna Longevity Centers", title: "Technology for Healthier Ageing.", text: "Connected preventive, wellness and healthy-ageing experiences designed around long-term wellbeing.", img: IMG.techAgeing },
];

const FLOW = [
  { icon: Database, title: "G Med ID", sub: "Health Information", tone: "border-blue-200 bg-blue-50 text-blue-700" },
  { icon: Activity, title: "Connected Devices", sub: "Health Measurements", tone: "border-teal-200 bg-teal-50 text-teal-700" },
  { icon: Brain, title: "P³DSC™", sub: "Intelligence & Workflows", tone: "border-violet-200 bg-violet-50 text-violet-700" },
  { icon: Building2, title: "AI Kiosks & Health Hubs", sub: "Healthcare Infrastructure", tone: "border-blue-200 bg-blue-50 text-blue-700" },
  { icon: House, title: "Care@Home & Community", sub: "Real-World Delivery", tone: "border-teal-200 bg-teal-50 text-teal-700" },
  { icon: InfinityIcon, title: "Continuous Care", sub: "Connected Healthcare", tone: "border-amber-200 bg-amber-50 text-amber-700" },
];

export default function TechnologyScreen() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-[150px] h-28 w-[48%] bg-[linear-gradient(100deg,#e8edff_0%,rgba(232,237,255,.55)_58%,transparent_100%)] [clip-path:ellipse(75%_65%_at_20%_0%)]" />
        <Container className="relative grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:py-[68px]">
          <div className="relative z-10">
            <Reveal><Eyebrow>Technology</Eyebrow></Reveal>
            <Reveal delay={90}>
              <h1 className="mt-3 max-w-[560px] font-franklin text-[32px] font-semibold leading-[1.28] sm:text-[36px] lg:text-[38px] lg:leading-[1.35]">
                Technology That Brings<br />Better Healthcare Closer
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 max-w-[520px] text-[14px] leading-[1.8] sm:text-[14px]">
                From connected health devices and intelligent data systems to AI-powered health hubs, Telth brings together the technology and infrastructure needed to make healthcare more connected, proactive and accessible.
              </p>
              <p className="mt-3 font-open text-[13px] font-normal text-teal-600">Connected technology. Human care. Real-world impact.</p>
            </Reveal>
          </div>
          <Reveal dir="zoom" delay={150}>
            <div className="relative mx-auto w-full max-w-[620px] overflow-hidden rounded-[16px] border border-[#b7cce7] bg-[radial-gradient(ellipse_at_52%_46%,#e4f2ff_0%,#d1e5fb_42%,#5e8cd1_100%)] shadow-[0_12px_30px_rgba(35,83,151,.14)]">
              <span aria-hidden="true" className="absolute -left-5 -top-5 z-10 h-16 w-16 rounded-full border border-white/50" />
              <span aria-hidden="true" className="absolute -bottom-6 -right-5 z-10 h-20 w-20 rounded-full border border-white/45" />
              <img src={technologyHero} alt="TELTH connected health hub and diagnostic devices" className="relative z-0 aspect-[1.68/1] w-full object-contain mix-blend-multiply" />
            </div>
          </Reveal>
        </Container>

        <Container className="relative pb-12 sm:pb-16 lg:pb-20">
          <div className="grid grid-cols-2 gap-4 rounded-full border border-slate-200 bg-white px-3 py-5 shadow-[0_5px_18px_rgba(15,23,42,.12)] sm:grid-cols-4 sm:px-6 sm:py-6">
            {STATS.map((s, i) => (
              <Reveal key={s.b} delay={i * 90} className="text-center">
                <p className="inline font-franklin text-[25px] font-normal leading-none text-brand sm:text-[28px]">{s.v}</p>
                {s.a && <span className="ml-1 text-[11px] font-normal text-teal-600">{s.a}</span>}
                <p className="mt-1 text-[10px] font-normal text-slate-500 sm:text-[11px]">{s.b}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* connected technology */}
      <Section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#4567a8_0%,#86b2f0_50%,#6e9add_100%)] p-5 shadow-[0_22px_60px_-35px_rgba(34,75,150,.55)] sm:rounded-[34px] sm:p-8 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full border border-white/20" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full border border-white/20" />
            <div className="relative">
              <div className="mx-auto max-w-[920px] rounded-[20px] border border-white/40 bg-white/35 px-5 py-5 text-center shadow-sm backdrop-blur-md sm:px-10 sm:py-6">
                <SectionTitle center eyebrow="Connected Technology" title="Connected Technology" text="Telth connects health information, monitoring devices and intelligent technology to support a more continuous healthcare experience." />
              </div>
              <Reveal delay={80}>
                <div className="mx-auto mt-5 max-w-[1120px] overflow-hidden rounded-[18px] shadow-[0_12px_35px_rgba(22,53,100,.18)]">
                  <img src={connectedTechnologyArtwork} alt="Connected healthcare technology linking patients, clinicians, devices and health information" loading="lazy" decoding="async" className="aspect-[2.1/1] w-full object-cover sm:aspect-[2.25/1]" />
                </div>
              </Reveal>
            </div>
          <div className="relative mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-7">
            {PILLARS.map((p, i) => {
              const accent = ["text-blue-600", "text-teal-600", "text-violet-600", "text-orange-500"][i];
              const iconTone = ["bg-blue-50 text-blue-600", "bg-teal-50 text-teal-600", "bg-violet-50 text-violet-600", "bg-orange-50 text-orange-500"][i];
              const items = p.points ?? p.chips ?? [];
              return (
                <Reveal key={p.tag} delay={(i % 2) * 100} className="h-full">
                  <article className="card-hover h-full overflow-hidden rounded-[16px] border border-white/70 bg-white shadow-[0_2px_8px_rgba(15,23,42,.12)]">
                    <div className="px-5 py-5 sm:px-6 sm:py-5">
                      <h3 className="font-franklin text-[18px] font-semibold text-slate-900">{p.tag}</h3>
                      <p className={`mt-0.5 text-[12px] font-medium ${accent}`}>{p.title}</p>
                      <p className="mt-3 text-[12.5px] leading-[1.65] text-slate-600">{p.text}</p>
                      {p.tag === "P³DSC" ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.chips?.map((chip) => (
                            <span key={chip} className="rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[10px] font-medium leading-none text-violet-600">{chip}</span>
                          ))}
                        </div>
                      ) : (
                        <ul className={`mt-3 grid gap-x-4 gap-y-1.5 ${items.length > 3 ? "sm:grid-cols-2" : ""}`}>
                          {items.map((item) => (
                            <li key={item} className="flex items-start gap-1.5 text-[11.5px] leading-[1.45] text-slate-600">
                              <span className={`mt-px flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full ${iconTone.split(" ")[0]}`}>
                                <Check className={`h-2.5 w-2.5 ${iconTone.split(" ")[1]}`} strokeWidth={3} aria-hidden="true" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          </div>
        </Container>
      </Section>
      {/* real-world deployment */}
      <Section id="real-world-deployment"><Container>
        <SectionTitle center eyebrow="Real-World Deployment" title="Bringing Telth Technology Into Communities" text="Telth provides the technology, infrastructure and connected-care models that enable entrepreneurs and healthcare partners to bring modern healthcare closer to the communities they serve." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DEPLOY.map((d, i) => (
            <Reveal key={d.tag} delay={(i % 3) * 80} className="h-full">
              <article className="card-hover h-full overflow-hidden rounded-[16px] border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,.07)]">
                <div className={`img-zoom relative overflow-hidden ${i < 3 ? "aspect-[1.85/1]" : "aspect-[2.15/1]"}`}>
                  <img src={d.img} alt={d.tag} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent" />
                  <p className="absolute bottom-3 left-4 font-franklin text-[14px] font-semibold text-white">{d.tag}</p>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-[14px] font-semibold leading-snug text-brand">{d.title}</h3>
                  <p className="mt-2 text-[12px] leading-[1.65] text-slate-600">{d.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
      </Section>

      {/* technology → care */}
      <Section className="bg-white py-12 sm:py-14">
        <Container>
          <div className="mx-auto max-w-[1128px] rounded-[14px] border border-slate-200 bg-white px-5 py-6 shadow-[0_8px_28px_rgba(15,23,42,.16),0_2px_8px_rgba(15,23,42,.08)] sm:px-8 sm:py-7">
            <SectionTitle center title="From Technology to Real-World Care" text="Telth technology is designed to move beyond screens and devices connecting people, healthcare professionals, Care Managers and communities through practical care environments." className="max-w-[740px]" />
          <ol className="mx-auto mt-8 flex max-w-6xl items-start justify-between gap-2 overflow-x-auto pb-1 sm:gap-3">
            {FLOW.map((step, i) => (
              <li key={step.title} className="flex min-w-[118px] flex-1 items-start justify-center gap-1.5 sm:min-w-0 sm:gap-2">
                <div className="flex min-w-[96px] flex-col items-center text-center">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${step.tone}`}>
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 text-[11px] font-semibold leading-tight text-slate-700">{step.title}</span>
                  <span className="mt-0.5 text-[10px] leading-tight text-slate-500">{step.sub}</span>
                </div>
                {i < FLOW.length - 1 && <ArrowRight className="mt-3 h-3.5 w-3.5 flex-none text-slate-300" aria-hidden="true" />}
              </li>
            ))}
          </ol>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="The Future of Connected Healthcare"
        title="Build the Future of Connected Healthcare With Telth"
        text="Explore Telth technology, healthcare infrastructure and opportunities to bring connected care closer to your community."
        bg={IMG.techFuture}
        appearance="technology"
        primary={{ label: "Explore Our Technology", to: `${ROUTES.enquiry}?type=Technology%20%2F%20MedPreneur` }}
        secondary={{ label: "Become a Medpreneur", to: `${ROUTES.enquiry}?type=Technology%20%2F%20MedPreneur` }}
      />
    </>
  );
}











