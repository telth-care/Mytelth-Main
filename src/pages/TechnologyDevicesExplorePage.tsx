import { useMemo, useState } from "react";
import { Btn, Container, Eyebrow, Reveal, Section, SectionTitle } from "../components/ui";
import TechnologyEnquiryForm from "../components/TechnologyEnquiryForm";
import { ROUTES } from "../lib/links";
import hesV1 from "../assets/Frame 668.png";
import hesPro from "../assets/Frame 669.png";
import mhes from "../assets/Frame 670.png";
import hub from "../assets/Frame 671.png";
import clinic from "../assets/Frame 672.png";
import medicalCenter from "../assets/Frame 673.png";
import medChopper from "../assets/Frame 674.png";
import devicesHero from "../assets/smarterway.png";

const FILTERS = ["All Solutions", "Portable diagnostics", "Kiosks & hubs", "Clinics & centers"] as const;
type Filter = (typeof FILTERS)[number];
const SOLUTIONS = [
  { no: "01", name: "TELTH HES V01", type: "Portable diagnostics", badge: "22 parameters", subtitle: "Portable Health Examination System", intro: "Essential health assessment at the point of care.", features: "Compact mobile diagnostic kit; structured patient capture; digital examination workflow; optional clinical connectivity.", uses: "Care@Home visits, rural screening, community outreach, assisted elderly care.", spec: "Portable carrying kit; 22-parameter claimed configuration; connect record workflow; precise sensor list, battery and connectivity pending datasheet.", image: hesV1 },
  { no: "02", name: "TELTH HES PRO", type: "Portable diagnostics", badge: "45 parameters", subtitle: "Advanced Portable Examination System", intro: "Expanded field diagnostics in a professional portable format.", features: "Modular sensor kit; structured assessment; clinician review; remote follow-up workflows; digital records.", uses: "Physician outreach, advanced Care Manager teams, employer screening, home visits.", spec: "Portable multi-device kit; 45-parameter claimed configuration; sensor-by-sensor test menu and accuracy pending verification.", image: hesPro },
  { no: "03", name: "TELTH M-HES", type: "Portable diagnostics", badge: "90 parameters", subtitle: "Master Health Examination System", intro: "A connected examination station for broader preventive screening.", features: "Integrated measurement workflow; patient reports; longitudinal tracking; optional AI-assisted insights and teleconsultation.", uses: "Clinics, corporate health programs, diagnostic centers, preventive health services.", spec: "Station-based platform; 90-parameter claimed configuration; peripherals, sample types, calibration and test turnaround pending datasheet.", image: mhes },
  { no: "05", name: "TELTH AI MEDCONNECT HUB + DEXA", type: "Kiosks & hubs", badge: "DEXA option", subtitle: "Connected Diagnostics & Preventive Health Hub", intro: "A dedicated facility for advanced screening and imaging-led preventive services.", features: "Connected diagnostics; optional DEXA bone-density/body-composition assessments; teleconsultation; care-plan enrollment; pharmacy linkage.", uses: "Diagnostic operators, hospitals, corporate screening, bone-health and preventive care centers.", spec: "Facility-based configuration; DEXA hardware optional; installation, radiological licensing, software and qualified operators required where applicable.", image: hub },
  { no: "06", name: "TELTH MULTISPECIALTY MINUTE CLINIC", type: "Clinics & centers", badge: "Walk-in model", subtitle: "Connected Multispecialty Walk-In Clinic", intro: "Convenient consultations and screening with specialist referral pathways.", features: "General and scheduled specialty consultation; M-HES or kiosk diagnostics; e-prescription workflow; pharmacy and Care@Home links.", uses: "Pharmacy-adjacent clinics, campuses, neighborhoods, satellite hospital networks.", spec: "Staffed clinic, not a single device; equipment and specialty mix depend on site plan; no guaranteed consultation duration.", image: clinic },
  { no: "07", name: "TELTH AI MULTISPECIALTY MEDICAL CENTER", type: "Clinics & centers", badge: "DEXA · CT · MRI options", subtitle: "Integrated Treatment, Diagnostics & Pharmacy", intro: "Scalable multispecialty center connecting physicians, pharmacy and care.", features: "Specialist consultations; laboratory diagnostics; optional DEXA, CT, MRI ultrasound and X-ray; pharmacy; care coordination; ETERNA wellness options.", uses: "Regional medical centers, hospital partners, health innovation campuses, institutional networks.", spec: "Essential / Advanced / Comprehensive facility tiers; CT and MRI are optional capital-intensive installations with dedicated site and staffing requirements.", image: medicalCenter },
  { no: "08", name: "TELTH MedChopper™", type: "Clinics & centers", badge: "MEDICINE", subtitle: "The World's Healthcare, Without Geographical Boundaries", intro: "Advanced airborne healthcare mobility and AI-connected mobile surgical facilities.", features: "Specialist consultations; mobile diagnostics; optional DEXA, CT, MRI, ultrasound and X-ray; pharmacy; care coordination.", uses: "Regional medical centers, hospital partners, health innovation campuses, institutional networks.", spec: "Concept and operational capabilities depend on aviation approvals, clinical governance, aircraft configuration and local regulation.", image: medChopper },
];
const COMPARISON = [
  ["HES V01", "22", "Mobile / Home", "Essential examination", "No"], ["HES Pro", "45", "Mobile / Outreach", "Expanded portable assessment", "No"], ["M-HES", "90", "Clinic / Station", "Master examination workflow", "As separately integrated"], ["AI MedConnect Kiosk", "120–180", "Hospital / Pharmacy", "Connected self/assisted screening", "As separately integrated"], ["AI MedConnect Hub", "Site-specific", "Dedicated Hub", "Preventive screening + Consultations", "Optional DEXA"], ["Multispecialty Minute Clinic", "Site-specific", "Walk-in Clinic", "Physician + Diagnostics + Pharmacy", "Referral / Configured"], ["AI Multispecialty Medical Center", "Site-specific", "Medical facility", "Multispecialty treatment + Diagnostics", "Optional DEXA / CT / MRI"],
];

export default function TechnologyDevicesExplorePage() {
  const [filter, setFilter] = useState<Filter>("All Solutions");
  const visible = useMemo(() => filter === "All Solutions" ? SOLUTIONS : SOLUTIONS.filter((s) => s.type === filter), [filter]);
  return <>
    <Section className="bg-white py-10 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-24 h-24 w-[46%] bg-[linear-gradient(100deg,#e8edff_0%,rgba(232,237,255,.58)_65%,transparent_100%)] [clip-path:ellipse(76%_65%_at_18%_0%)]" />
      <Container><div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <Eyebrow>TELTH Devices, Gadgets &amp; AI Healthcare Infrastructure</Eyebrow>
          <h1 className="mt-4 max-w-[550px] font-franklin text-4xl font-medium leading-[1.28] text-slate-900 sm:text-5xl">Smart Diagnostics.<br />Connected Care.<br />One TELTH Ecosystem.</h1>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600">From 22-parameter portable examinations to AI-connected kiosks, DEXA-enabled hubs and configurable multispecialty medical centers technology designed to bring care closer to people.</p>
          <div className="mt-6"><Btn to={ROUTES.enquiry} className="!min-h-[42px] !rounded-lg !px-5 !py-2 !text-[13px]">Request Demo</Btn></div>
        </Reveal>
        <Reveal dir="right"><img src={devicesHero} alt="TELTH AI Health Hub connected diagnostic and care center" className="h-[260px] w-full rounded-2xl object-cover shadow-[0_12px_30px_rgba(15,23,42,.14)] sm:h-[300px]" /></Reveal>
      </div></Container>
    </Section>
    <Section id="product-portfolio" className="bg-white pt-4 sm:pt-8">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <SectionTitle center eyebrow="Product & Infrastructure Portfolio" title="Seven solutions. Three deployment categories." text="Explore the intended applications, proposed configurations and connected-care workflows. Parameter figures below are TELTH-provided configuration targets; an approved test-by-test specification is still required." />
        <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter solutions">
          {FILTERS.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors ${filter === item ? "border-blue-600 bg-blue-600 text-white" : "border-blue-200 bg-white text-blue-700 hover:bg-blue-50"}`}>{item}</button>)}
        </div>
        <div className="mt-8 grid gap-5 sm:gap-6">
          {visible.map((s, index) => <Reveal key={s.no}>
            <article className="grid overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_5px_18px_rgba(15,23,42,.14)] md:min-h-[694px] md:grid-cols-2">
              <div className={`flex min-h-[280px] items-center justify-center overflow-hidden bg-white sm:min-h-[340px] md:min-h-[694px] ${index % 2 ? "md:order-2" : ""}`}>
                <img src={s.image} alt={s.name} loading="lazy" className="aspect-[619/694] h-auto w-full max-w-[619px] object-cover object-center" />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold text-violet-700"><span>Solution {s.no}</span><span className="rounded bg-violet-100 px-3 py-1 text-[11px]">{s.badge}</span></div>
                <h2 className="mt-3 font-franklin text-[20px] font-semibold leading-tight text-slate-950 sm:text-[22px]">{s.name}</h2>
                <p className="mt-2 text-[14px] font-medium text-slate-700">{s.subtitle}</p>
                <p className="mt-4 text-[12.5px] leading-6 text-slate-700">{s.intro}</p>
                <div className="mt-5 grid gap-4 text-[12px] leading-6 text-slate-600">
                  <div><strong className="mb-1 block font-semibold text-slate-900">Features</strong>{s.features}</div>
                  <div><strong className="mb-1 block font-semibold text-slate-900">Use Cases</strong>{s.uses}</div>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-4 text-[12px] leading-6 text-slate-600"><strong className="mb-1 block font-semibold text-slate-900">Specification Snapshot</strong>{s.spec}</div>
                <div className="mt-5"><Btn to={`${ROUTES.enquiry}?type=${encodeURIComponent(`Enquiry about ${s.name}`)}`} className="!min-h-[42px] !rounded-lg !px-5 !py-2 !text-[12px]">Enquiry about this solution</Btn></div>
              </div>
            </article>
          </Reveal>)}
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-center text-[11px] leading-5 text-orange-600">Product imagery includes supplied photographs and conceptual renders. Visuals are illustrative and may not reflect final installed equipment, device configuration or current availability.</p>
      </div>
    </Section>
    <Section className="bg-slate-50"><Container>
      <SectionTitle center eyebrow="Choose the Right Deployment" title="Compare TELTH solutions" text="Parameter totals are not equivalent to independent laboratory tests or unique biomarkers. A signed parameter register should distinguish directly measured, calculated and clinically reviewed outputs." />
      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-[0_4px_16px_rgba(15,23,42,.08)]"><table className="w-full min-w-[760px] border-collapse text-left text-[13px]"><thead className="bg-[#172744] text-white"><tr>{["Solution", "Claimed parameters", "Deployment", "Core Service", "Imaging"].map((h) => <th key={h} className="px-5 py-5 font-semibold">{h}</th>)}</tr></thead><tbody>{COMPARISON.map((row) => <tr key={row[0]} className="border-t border-slate-200">{row.map((cell) => <td key={cell} className="px-5 py-5 text-slate-700">{cell}</td>)}</tr>)}</tbody></table></div>
    </Container></Section>
    <Section id="request-demo" className="bg-white py-10 sm:py-14">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="relative grid gap-5 overflow-hidden rounded-[28px] bg-[linear-gradient(125deg,#496cae_0%,#91baf2_54%,#4268aa_100%)] p-5 shadow-[0_18px_46px_-26px_rgba(35,72,137,.48)] sm:gap-7 sm:rounded-[32px] sm:p-7 lg:grid-cols-[.86fr_1.14fr] lg:gap-8 lg:p-8">
          <span aria-hidden="true" className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full border border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-8 -right-7 h-24 w-24 rounded-full border border-white/25" />
          <div className="relative flex flex-col justify-center rounded-[22px] border border-white/35 bg-white/25 p-6 text-[#102f55] shadow-sm backdrop-blur-sm sm:p-8">
            <p className="font-franklin text-[12px] font-semibold uppercase tracking-[.12em]">Build with TELTH</p>
            <h2 className="mt-4 font-franklin text-[25px] font-semibold leading-[1.28] text-[#102f55] sm:text-[29px]">Prepare your healthcare business for the next era of connected care.</h2>
            <p className="mt-5 text-[14px] leading-[1.65]">Explore device demonstrations, deployment models, hospital and pharmacy partnerships, Care Manager networks and medical-center planning.</p>
            <div className="mt-6 space-y-3 text-[14px]">
              <p><strong className="font-semibold">Phone:</strong> +91 7904877505</p>
              <p><strong className="font-semibold">Email:</strong> info@mytelth.com</p>
              <p><strong className="font-semibold">Website:</strong> mytelth.com</p>
            </div>
          </div>
          <TechnologyEnquiryForm title="Request a demonstration" buttonLabel="Send" enquiryType="Technology / MedPreneur" solutionOptions={SOLUTIONS.map((solution) => solution.name)} />
        </div>
      </div>
    </Section>
  </>;
}
