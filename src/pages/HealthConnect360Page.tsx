import { useState } from "react";
import { ArrowRight, ArrowUpRight, CircleDot, Heart, House, MonitorSmartphone, PanelsTopLeft, Plus, Sparkles, Waypoints } from "lucide-react";
import { Btn, Container, Eyebrow, Reveal, Section, SectionTitle } from "../components/ui";
import TechnologyEnquiryForm from "../components/TechnologyEnquiryForm";
import { ROUTES } from "../lib/links";
import cardioDevice from "../assets/Group 596.png";
import diaDevice from "../assets/Group 597.png";
import vitalDevice from "../assets/Group 598.png";
import respiraDevice from "../assets/Group 600.png";
import healthConnectDashboard from "../assets/connect360.png";
import humanMonitoringImage from "../assets/human.png";

const LAYERS = [
  { icon: Waypoints, name: "Connect", text: "Bring compatible ECG, glucose, blood-pressure, vital-sign and respiratory measurements into a unified patient record through validated device integrations." },
  { icon: CircleDot, name: "Monitor", text: "Review longitudinal trends, configurable thresholds, device connectivity and patient-reported information in patient and clinician interfaces." },
  { icon: Sparkles, name: "Assist with AI", text: "Support prioritization, summaries and review workflows where models are validated for their intended use. Clinical decisions remain with qualified professionals." },
  { icon: Heart, name: "Coordinate", text: "Route relevant findings to the assigned care manager, physician or care team using defined escalation and acknowledgment workflows." },
  { icon: ArrowUpRight, name: "Extend Care@Home", text: "Support chronic-care follow-up, remote monitoring programs and continuity between home, clinic, kiosk and hub." },
  { icon: PanelsTopLeft, name: "Document", text: "Associate monitoring reports with G Med ID and governed records on RootCloud, subject to patient consent and role-based access." },
];

const ARCH = [
  ["01", "CAPTURE", "HealthGuard AI devices, ECG, CGM, BP, vital and respiratory device inputs."],
  ["02", "CONNECT", "THOS Health Connect OS device adapters, data normalization and secure transmission."],
  ["03", "ORGANIZE", "RootCloud + G Med ID identity linkage, permissions, longitudinal records and audit logs."],
  ["04", "REVIEW", "HealthConnect 360 patient, care manager and clinician dashboards with configured alerts."],
  ["05", "RESPOND", "Care@Home follow-up, clinical review, escalation and care documentation."],
];

const DEVICE_FAMILY = [
  { name: "CardioGuard AI™", type: "Cardiac monitoring", text: "Proposed chest-worn cardiac monitoring for ECG and rhythm review, subject to device specifications.", image: cardioDevice },
  { name: "DiaGuard AI™", type: "Glucose monitoring", text: "Proposed CGM integration for glucose trends, reporting and diabetes care-team follow-up.", image: diaDevice },
  { name: "BPGuard AI™", type: "Blood pressure", text: "Connected blood-pressure readings for review in a longitudinal monitoring view.", image: vitalDevice },
  { name: "VitalGuard AI™", type: "Multiparameter", text: "Multiple vital-sign inputs assembled into a unified longitudinal monitoring view.", image: vitalDevice },
  { name: "RespiraGuard AI™", type: "Respiratory", text: "Respiratory monitoring integrations where supported by the selected device and care pathway.", image: respiraDevice },
  { name: "HealthConnect 360", type: "Software Platform", text: "Unified device connectivity, monitoring, care-team workflows and physician access, powered by THOS.", image: healthConnectDashboard },
];

const REQUIREMENT_GROUPS = {
  Platform: [
    ["Device ingestion", "API/SDK/Bluetooth gateway integrations", "Confirm for each device model"],
    ["Patient identity", "G Med ID linkage", "Requires implementation and consent workflow"],
    ["Clinical records", "RootCloud record synchronization", "Verify API, retention and audit requirements"],
    ["Care management", "Role-based worklists and follow-up tasks", "Workflow design to be tested"],
    ["AI assistance", "Summaries and configurable review flags", "Model-specific validation required"],
    ["Interoperability", "FHIR/HL7 where applicable", "Interface conformance to be verified"],
  ],
  "Cardiac Patch": [
    ["ECG capture", "Waveform capture using the confirmed lead configuration", "Hardware and lead configuration to be confirmed"],
    ["Heart-rate trends", "Longitudinal heart-rate and rhythm trend review", "Confirm measurement and reporting specifications"],
    ["Device ingestion", "Transfer through a validated device integration", "Confirm API, SDK or gateway for each model"],
    ["Wearability", "Chest-worn patch concept", "Final size, wear duration and adhesive safety to be verified"],
    ["Clinical review", "Reports routed to authorized clinicians and care teams", "Clinical workflow and responsibilities to be defined"],
    ["Alerts and escalation", "Configured findings routed for review", "Thresholds and response times require clinical governance"],
  ],
  "Security & Clinical": [
    ["Patient consent", "Consent-aware data collection and sharing", "Consent workflow and withdrawal process to be implemented"],
    ["Access control", "Role-based access for patients and care teams", "Roles and permissions to be configured and reviewed"],
    ["Data protection", "Secure transmission and governed records", "Security controls and retention requirements to be verified"],
    ["Clinical oversight", "AI-assisted review with clinician oversight", "Model-specific validation and intended use required"],
    ["Interoperability", "FHIR/HL7 interfaces where applicable", "Interface conformance to be verified"],
    ["Regulatory status", "Device and software claims assessed individually", "Manufacturer documentation and local requirements required"],
  ],
} as const;

export default function HealthConnect360Page() {
  const [activeRequirementGroup, setActiveRequirementGroup] = useState<keyof typeof REQUIREMENT_GROUPS>("Platform");
  const requirements = REQUIREMENT_GROUPS[activeRequirementGroup];
  return <>
    <Section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-16">
          <Reveal><Eyebrow>TELTH HealthGuard AI · Powered by THOS</Eyebrow><h1 className="mt-4 font-franklin text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">HealthConnect 360</h1><p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600">One connected-care experience for wearable health devices, patients, care managers, physicians, and healthcare organizations designed to bring monitoring insights into coordinated care.</p><p className="mt-4 max-w-xl text-[11px] leading-5 text-blue-600">Platform and device features shown are proposed capabilities, subject to hardware integration, clinical validation and local regulatory requirements.</p><div className="mt-5"><Btn to={`${ROUTES.enquiry}?type=HealthConnect%20360`}>Request a partnership discussion</Btn></div></Reveal>
          <Reveal dir="right"><img src={healthConnectDashboard} alt="HealthConnect 360 care-team monitoring dashboard" loading="eager" className="w-full object-contain" /></Reveal>
        </div>
        <div className="mt-12 grid gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-center text-[11px] text-slate-600 sm:grid-cols-4">{["Wearables & Devices", "Thos Health Connect OS", "Rootcloud · G MED ID", "Care@Home · Physician"].map((label) => <span key={label}>{label}</span>)}</div>
      </Container>
    </Section>

    <Section className="bg-white py-8 sm:py-10 lg:py-12">
      <Container>
        <div className="mx-auto max-w-[890px] text-center">
          <p className="font-open text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-600 sm:text-[12px]">The Connected-Care Layer</p>
          <h2 className="mt-3 font-franklin text-[23px] font-semibold leading-tight text-slate-950 sm:text-[27px]">From health signals to a coordinated response.</h2>
          <p className="mx-auto mt-4 max-w-[690px] text-[11px] leading-[1.65] text-slate-600 sm:text-[12px]">HealthConnect 360 is the proposed remote monitoring and care coordination experience. TELTH HealthGuard AI identifies the wearable-device family; THOS Health Connect OS provides the software and integration layer.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1100px] gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-10">
          {LAYERS.map(({ icon: Icon, name, text }, index) => <Reveal key={name} className="h-full"><article className="h-full min-h-[220px] rounded-[19px] border border-slate-200/90 bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,.12),inset_0_1px_3px_rgba(15,23,42,.04)] sm:min-h-[260px] sm:p-5"><span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#f0e9ff] text-blue-500 sm:h-[58px] sm:w-[58px]"><Icon size={25} strokeWidth={2.6} className={index % 2 === 0 ? "text-cyan-500" : "text-blue-500"} /></span><h3 className="mt-3 font-franklin text-[17px] font-medium text-slate-700 sm:mt-4 sm:text-[22px]">{name}</h3><p className="mt-2.5 text-[12px] leading-[1.7] text-slate-600 sm:mt-3 sm:text-[14px]">{text}</p></article></Reveal>)}
        </div>
      </Container>
    </Section>

    <Section className="bg-white py-8 sm:py-10 lg:py-12">
      <Container>
        <div className="mx-auto max-w-[1080px] text-center">
          <p className="font-open text-[12px] font-semibold uppercase tracking-[0.09em] text-blue-600 sm:text-[13px]">THOS Operating Architecture</p>
          <h2 className="mt-3 font-franklin text-[26px] font-semibold leading-tight text-slate-950 sm:text-[30px]">One operating system. Multiple points of care.</h2>
          <p className="mx-auto mt-4 text-[13px] leading-relaxed text-slate-700 sm:text-[14px]">A modular architecture designed to link patient devices with TELTH’s clinical and service ecosystem.</p>
        </div>
        <ol className="mx-auto mt-8 grid max-w-[1240px] auto-rows-fr gap-x-4 gap-y-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5 lg:gap-x-5">
          {ARCH.map(([n, title, text]) => <Reveal key={n} className="h-full"><li className="relative h-full min-h-[138px] rounded-[7px] border border-blue-200 bg-[#f5f8fc] px-4 pb-3 pt-6 text-center"><span className="absolute -top-[22px] left-1/2 flex h-[34px] w-[34px] -translate-x-1/2 items-center justify-center rounded-full bg-[#2b70b9] text-[12px] font-semibold text-white shadow-[0_3px_8px_rgba(15,23,42,.18)]">{n}</span><h3 className="font-franklin text-[13px] font-bold text-slate-900">{title}</h3><p className="mt-2.5 text-[12px] leading-[1.65] text-slate-600">{text}</p></li></Reveal>)}
        </ol>
      </Container>
    </Section>

    <Section>
      <Container><SectionTitle center eyebrow="TELTH HealthGuard AI Family" title="Purpose-built monitoring. One connected experience." text="Distinct device categories serve different clinical use cases. Product capabilities and approvals must be confirmed individually." />
        <div className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2">{DEVICE_FAMILY.map((device) => <Reveal key={device.name} className="h-full"><article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,.04)]"><div className="flex aspect-[2.05/1] items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-4 sm:p-5"><img src={device.image} alt={device.name} loading="lazy" className="h-full w-full scale-[1.12] object-contain" /></div><div className="flex min-h-32 flex-1 flex-col p-5 sm:p-6"><div className="flex flex-wrap items-center gap-2.5"><h3 className="text-[15px] font-semibold text-blue-700 sm:text-base">{device.name}</h3><span className="rounded-full border border-blue-300 px-3 py-1 text-[9px] font-semibold uppercase tracking-wide text-slate-500 sm:text-[10px]">{device.type}</span></div><p className="mt-3 text-[13px] leading-[1.7] text-slate-600 sm:text-[14px]">{device.text}</p></div></article></Reveal>)}</div>
        <p className="mx-auto mt-5 max-w-4xl text-center text-[10px] leading-5 text-slate-500">Naming policy: HealthGuard AI is the wearable family; HealthConnect 360 is the patient and clinical monitoring experience; THOS is the operating platform. These capabilities remain subject to device selection, validation and approvals.</p>
      </Container>
    </Section>

    <Section className="bg-white">
      <Container><SectionTitle center eyebrow="Featured Device · CardioGuard AI" title="Every Beat Matters." text="A proposed compact, chest-worn monitoring device designed for placement in the clinically appropriate chest position not an arm-worn glucose sensor." />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12"><Reveal><div className="space-y-5">{[["ECG-based monitoring concept", "ECG waveform capture and heart-rate/rhythm trend review, dependent on confirmed hardware and lead configuration."], ["AI-assisted interpretation workflow", "Potential flagging and prioritization of clinically validated findings, with clinician oversight."], ["Connected clinical review", "Transfer reports to authorized clinicians and Care@Home teams using THOS."], ["Wearability by design", "Miniature chest-patch concept with final size, wear duration and adhesive safety to be verified."]].map(([title, text]) => <div key={title}><h3 className="font-franklin text-[17px] font-semibold text-slate-800 sm:text-[18px]">{title}</h3><p className="mt-1 text-[14px] leading-7 text-slate-500 sm:text-[15px]">{text}</p></div>)}<Btn to={`${ROUTES.enquiry}?type=CardioGuard%20AI`}>Discuss CardioGuard Integration</Btn></div></Reveal><Reveal dir="right"><img src={humanMonitoringImage} alt="Illustration of a person wearing a connected cardiac patch with health readings on a phone" loading="lazy" className="mx-auto h-auto w-full max-w-3xl object-contain" /></Reveal></div>
      </Container>
    </Section>

    <Section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container><div className="relative mx-auto max-w-[1012px] overflow-hidden rounded-[25px] bg-[linear-gradient(115deg,#4563a2_0%,#83b2f3_48%,#7eacf0_72%,#38568f_100%)] px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-10 lg:py-11">
        <span aria-hidden="true" className="pointer-events-none absolute -left-8 -top-10 h-24 w-24 rounded-full border border-white/20" /><span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-8 h-24 w-24 rounded-full border border-white/20" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[.94fr_1.06fr] lg:gap-10">
          <div><Eyebrow light>Care@Home Continuity</Eyebrow><h2 className="mt-3 max-w-[440px] font-franklin text-[26px] font-semibold leading-[1.15] !text-white sm:text-[30px]">Connected monitoring is only the beginning.</h2><p className="mt-3 max-w-[440px] text-[12px] leading-[1.8] text-white/95 sm:text-[13px]">TELTH’s differentiated opportunity is not another sensor. It is the workflow that connects a patient reading to an accountable care team and documents what happened next.</p><div className="mt-4 space-y-3.5">{[["Patient & family experience", "See permitted trends, adherence prompts and care instructions."], ["Care manager work queue", "Track assigned patients, exceptions, acknowledgments and follow-up tasks."], ["Physician oversight", "Review clinical context and decide whether escalation or treatment changes are appropriate."], ["Clinic, kiosk and hub continuity", "Link remote readings with visits and diagnostic reports where interoperable."]].map(([title, text]) => <div key={title}><h3 className="font-franklin text-[16px] font-semibold !text-white sm:text-[17px]">{title}</h3><p className="mt-1 text-[11px] leading-[1.7] text-white/95 sm:text-[12px]">{text}</p></div>)}</div></div>
          <Reveal dir="right"><div className="rounded-[16px] bg-[#45588f]/95 p-5 text-white shadow-[0_8px_22px_rgba(20,31,67,.2)] sm:p-6"><h3 className="font-franklin text-[18px] font-semibold !text-white sm:text-[20px]">Illustrative care-team worklist</h3><p className="mt-2 text-[11px] text-white/90 sm:text-[12px]">Demonstration interface with fictional patients and statuses.</p><div className="mt-5 space-y-2.5">{[["Patient A · Cardiac trend review", "Review", "text-orange-300"], ["Patient B · CGM follow-up", "Scheduled", "text-emerald-300"], ["Patient C · BP log check", "Reviewed", "text-emerald-300"], ["Patient D · Device disconnected", "Contact", "text-orange-300"]].map(([label, status, tone]) => <div key={label} className="flex min-h-10 items-center justify-between gap-3 rounded-[10px] bg-[#393568] px-3.5 py-2 text-[11px] sm:px-4 sm:text-[12px]"><span>{label}</span><span className={`shrink-0 font-semibold ${tone}`}>{status}</span></div>)}</div><p className="mt-5 text-[10px] leading-[1.7] text-white/90 sm:text-[11px]">An alert workflow is not an emergency response service. Monitoring coverage, response times and escalation responsibility must be contractually defined.</p></div></Reveal>
        </div>
      </div></Container>
    </Section>

    <Section>
      <Container><SectionTitle center eyebrow="Technical Due Diligence" title="Specifications & integration requirements." text="These tables intentionally distinguish proposed platform functionality from device specifications that still require manufacturer documentation and validation." />
        <div className="mt-8 flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Specification categories">{(Object.keys(REQUIREMENT_GROUPS) as Array<keyof typeof REQUIREMENT_GROUPS>).map((group) => <button key={group} type="button" role="tab" aria-selected={activeRequirementGroup === group} onClick={() => setActiveRequirementGroup(group)} className={`min-w-40 rounded-full border px-6 py-2.5 text-[13px] font-semibold transition-colors sm:text-[14px] ${activeRequirementGroup === group ? "border-blue-600 bg-blue-600 text-white" : "border-blue-500 bg-white text-blue-600 hover:bg-blue-50"}`}>{group}</button>)}</div>
        <div className="mt-8 overflow-x-auto rounded-[22px] border border-slate-200 bg-white"><table className="w-full min-w-[720px] border-collapse text-left text-[14px] lg:text-[15px]"><thead className="bg-[#172744] text-white"><tr>{["Capability", "Proposed design", "Status / validation"].map((head) => <th key={head} className="px-6 py-5 font-semibold">{head}</th>)}</tr></thead><tbody>{requirements.map((row) => <tr key={row[0]} className="border-t border-slate-200">{row.map((cell) => <td key={cell} className="px-6 py-5 leading-6 text-slate-700">{cell}</td>)}</tr>)}</tbody></table></div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[10px] leading-5 text-slate-700"><strong>Clinical and regulatory note:</strong> Heart-rate monitors, ECG patches, ambulatory ECG recorders and event monitors are different medical devices. Do not advertise diagnostic arrhythmia detection, continuous clinical surveillance, specific battery life, CE/FDA/CDSCO authorization, or emergency protection without product-specific evidence. “AI” refers to proposed software-assisted functions, not autonomous diagnosis.</div>
      </Container>
    </Section>

    <Section className="bg-white py-8 sm:py-10 lg:py-12">
      <Container>
        <div className="mx-auto max-w-[1240px] text-center">
          <p className="font-open text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-600 sm:text-[12px]">The Connected-Care Layer</p>
          <h2 className="mt-3 font-franklin text-[23px] font-semibold leading-tight text-slate-950 sm:text-[27px]">From health signals to a coordinated response.</h2>
        </div>
        <div className="mx-auto mt-7 grid max-w-[1240px] gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-8">
          {[ [House, "Home-based chronic care", "Remote follow-up programs for patients whose clinicians recommend longitudinal monitoring."], [Plus, "Hospitals & clinics", "Post-discharge follow-up, specialist review and continuity with outpatient services."], [MonitorSmartphone, "AI MedConnect hubs", "Connect episodic diagnostic visits with appropriately governed remote monitoring pathways."] ].map(([Icon, title, text]) => {
            const CardIcon = Icon as typeof House;
            return <Reveal key={title as string} className="h-full"><article className="h-full min-h-[184px] rounded-[17px] border border-slate-200/90 bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,.12),inset_0_1px_3px_rgba(15,23,42,.04)] sm:min-h-[204px] sm:p-[18px]"><span className="flex h-11 w-11 items-center justify-center rounded-[9px] bg-[#f0e9ff] text-cyan-500"><CardIcon size={22} strokeWidth={2.8} /></span><h3 className="mt-3 font-franklin text-[17px] font-medium text-slate-700 sm:text-[18px]">{title as string}</h3><p className="mt-2.5 text-[11px] leading-[1.75] text-slate-600 sm:text-[11.5px]">{text as string}</p></article></Reveal>;
          })}
        </div>
      </Container>
    </Section>

    <Section className="bg-white pb-14 pt-0 sm:pb-16 lg:pb-[72px]">
      <Container><div className="relative mx-auto max-w-[1012px] overflow-hidden rounded-[25px] bg-[linear-gradient(115deg,#4563a2_0%,#83b2f3_48%,#7eacf0_72%,#38568f_100%)] p-6 text-white sm:p-8 lg:p-10">
        <span aria-hidden="true" className="pointer-events-none absolute -left-8 -top-10 h-24 w-24 rounded-full border border-white/20" /><span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-8 h-24 w-24 rounded-full border border-white/20" />
        <div className="relative grid items-center gap-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-8">
          <div className="rounded-[23px] border border-white/30 bg-white/20 p-5 text-[#102d50] backdrop-blur-sm sm:p-6 lg:p-5"><p className="font-franklin text-[11px] font-semibold uppercase tracking-[0.12em]">Partner with TELTH</p><h2 className="mt-4 max-w-[390px] font-franklin text-[25px] font-semibold leading-[1.4] text-[#102d50] sm:text-[27px]">Build a connected-care program with HealthConnect 360.</h2><p className="mt-5 max-w-[410px] text-[14px] leading-[1.4] text-[#102d50] sm:text-[15px]">For hospitals, clinics, care networks, medical-device manufacturers, channel partners and distributors exploring wearable monitoring integrated with TELTH’s Care@Home ecosystem.</p><p className="mt-5 space-y-1 text-[14px] leading-6 text-[#102d50] sm:text-[15px]"><span className="block"><strong>Phone:</strong> +91 7904877505</span><span className="block"><strong>Email:</strong> info@mytelth.com</span><span className="block"><strong>Website:</strong> mytelth.com</span></p></div>
          <TechnologyEnquiryForm title="Request a demonstration" buttonLabel="Send" enquiryType="Technology / MedPreneur" solutionOptions={["HealthConnect 360", "HealthGuard AI devices", "Care@Home monitoring", "Device integration"]} />
        </div>
      </div></Container>
    </Section>
  </>;
}


