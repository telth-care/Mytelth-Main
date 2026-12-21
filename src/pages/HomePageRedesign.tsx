import {
  Activity,
  Building2,
  Cloud,
  Cpu,
  Database,
  FileText,
  Globe2,
  Heart,
  HeartPulse,
  Home as HomeIcon,
  Layers3,
  Lock,
  Network,
  Stethoscope,
  Sparkles,
  Users,
  UserRound,
  Workflow,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Btn, Container, Reveal } from "../components/ui";
import { ROUTES } from "../lib/links";
import thosArtwork from "../assets/homethossectionimg.webp";
import appPatientArtwork from "../assets/homeapp1img.png";
import appDoctorArtwork from "../assets/homeapp2img.webp";
import appCareArtwork from "../assets/homeapp3img.png";
import partnerHealthcareImage from "../assets/image 43.png";
import partnerTechnologyImage from "../assets/image 44.png";
import partnerHospitalImage from "../assets/image 45.png";
import partnerResearchImage from "../assets/image 46.png";
import partnerInvestorImage from "../assets/image 47.png";
import partnerGovernmentImage from "../assets/image 48.png";
import telemedicineCallArtwork from "../assets/Telemedicine Call in a Cozy Living Room 1.png";
import communityFamilyArtwork from "../assets/Rectangle 376.png";
import personalMonitoringArtwork from "../assets/Rectangle 375.png";
import connectedWearableArtwork from "../assets/Rectangle 374.png";
import modernHomecareArtwork from "../assets/Modern Homecare Consultation with Smart Medical Kit 1.png";
import carePlanArtwork from "../assets/Care plan.png";
import journeyAnimation from "../assets/undefined - Imgur.gif";
import integratedResponseArtwork from "../assets/Group 732.png";
import fourPillarsBackground from "../assets/Component 92.png";
import personalCarePillarArtwork from "../assets/Group 728.png";
import communityPillarArtwork from "../assets/Group 729.png";
import homeCarePillarArtwork from "../assets/Group 730.png";
import careEconomyPillarArtwork from "../assets/Group 731.png";

const pillars = [
  { icon: Globe2, title: "Care @ Community", text: "Bringing healthcare closer to where people live through connected community healthcare services.", points: ["Book appointments instantly", "Video consultations", "Health records & prescriptions"], to: ROUTES.careCommunity, image: communityPillarArtwork, action: "Explore Care@Community" },
  { icon: HomeIcon, title: "Care @ Home", text: "Continuous care, recovery support and remote monitoring delivered at home.", points: ["Remote patient monitoring", "Home visit coordination", "Home visit coordination"], to: ROUTES.careHome, image: homeCarePillarArtwork, action: "Explore Care@Home" },
  { icon: UserRound, title: "Personal Care", text: "Continuous care, recovery support and remote monitoring delivered at home.", points: ["Remote patient monitoring", "Home visit coordination", "Home visit coordination"], to: ROUTES.personalCare, image: personalCarePillarArtwork, action: "Explore Care@Community" },
  { icon: Zap, title: "Intelligent Care Economy", text: "Connecting all healthcare services into one ecosystem.", points: ["Digital marketplace", "Pharmacy integration", "Lab & diagnostics network"], to: ROUTES.intelligentCareEconomy, image: careEconomyPillarArtwork, action: "Explore Intelligent Care Economy" },
];

const homeHeroSlides = [
  { src: telemedicineCallArtwork, alt: "Member speaking with a doctor by video from home" },
  { src: modernHomecareArtwork, alt: "Homecare clinician consulting with a member" },
  { src: connectedWearableArtwork, alt: "Connected health wearable monitoring a patient's vital signs" },
  { src: personalMonitoringArtwork, alt: "Member checking a health reading on a monitoring device" },
  { src: communityFamilyArtwork, alt: "Family receiving connected care at home" },
];

function HomeHeroCarousel() {
  return (
    <div className="relative">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath id="home-hero-wave-cut" clipPathUnits="objectBoundingBox">
            <path d="M 0 0 Q .5 .1 1 0 L 1 1 Q .5 .9 0 1 Z" />
          </clipPath>
        </defs>
      </svg>
      <div
        role="region"
        aria-label="Connected care in action"
        aria-roledescription="carousel"
        className="hero-marquee-window overflow-hidden"
        style={{ clipPath: "url(#home-hero-wave-cut)" }}
      >
        <div className="hero-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="hero-marquee-group">
              {homeHeroSlides.map(({ src, alt }, index) => (
                <div key={`${copy}-${alt}`} className="hero-marquee-slide aspect-[1.45/1] w-[82%] shrink-0 overflow-hidden rounded-[20px] sm:w-[62%] lg:w-[min(44vw,780px)]">
                  <img src={src} alt={copy === 0 ? alt : ""} loading={copy === 0 && index < 3 ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover object-center" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConnectedCareModels() {
  return (
    <div className="relative mx-auto mt-14 max-w-[1488px] lg:translate-x-[15px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-[134px] h-[234px] w-[234px] rounded-full bg-gradient-to-b from-[#9ebdff]/80 to-[#cbd8ff]/30 blur-[1px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 -left-12 h-36 w-36 rounded-full bg-gradient-to-b from-[#9ebdff]/70 to-[#d8e2ff]/20 blur-[1px]" />
      <div className="relative mx-auto grid max-w-[1132px] gap-6 sm:grid-cols-2 sm:gap-7 lg:gap-x-[36px] lg:gap-y-[26px]">
        {pillars.map(({ title, text, points, to, image, action }, index) => (
          <Reveal key={title} delay={index * 50} className="h-full">
            <article className="pillar-card relative isolate grid min-h-[330px] h-full grid-cols-[minmax(0,1fr)_38%] gap-3 overflow-hidden rounded-[16px] bg-[#5e8fe0] bg-cover bg-center p-5 text-white shadow-[0_18px_40px_-26px_rgba(28,77,161,.58)] sm:min-h-[430px] sm:gap-4 sm:p-8 lg:min-h-[344px] lg:grid-cols-[minmax(0,1fr)_39%] lg:gap-4 lg:rounded-[20px] lg:pb-[22px] lg:pl-[27px] lg:pr-0 lg:pt-[22px]" style={{ backgroundImage: `url(${fourPillarsBackground})` }}>
              <div className="relative z-10 flex min-w-0 flex-col">
                <span className="relative -ml-5 inline-flex min-h-10 max-w-max items-center rounded-l-none rounded-r-full border border-white/35 bg-[#6d96dc]/90 px-5 py-1 font-open text-[15px] font-medium text-white sm:text-[18px] lg:-ml-[27px] lg:min-h-10 lg:px-[27px] lg:text-[17px]">{title}</span>
                <p className="mt-5 text-[14px] leading-[1.5] text-white sm:text-[17px] lg:mt-[14px] lg:text-[16px]">{text}</p>
                <ul className="mt-4 space-y-2 lg:mt-3 lg:space-y-2">
                  {points.map((point, pointIndex) => <li key={`${point}-${pointIndex}`} className="flex items-center gap-2.5 text-[13px] leading-6 text-white sm:text-[16px] lg:gap-[14px] lg:text-[15px] lg:leading-[28px]"><Sparkles className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />{point}</li>)}
                </ul>
                <Btn to={to} variant="white" className="mt-auto min-h-[48px] self-start !rounded-[11px] !px-5 !py-2 !text-[14px] !font-semibold !text-[#2860cf] sm:!min-h-[54px] sm:!px-6 sm:!text-[16px] lg:!min-h-[42px] lg:!px-5 lg:!text-[15px]">{action}</Btn>
              </div>
              <img src={image} alt={`${title} care in action`} loading="lazy" decoding="async" className="relative z-10 mt-0.5 aspect-[1.45/1] w-full rounded-[12px] border border-white/60 object-cover object-center" />
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

const applications = [
  { label: "T-Care App", title: "T-Care App", icon: Users, image: appPatientArtwork, tone: "blue", to: ROUTES.carePlan, text: "A consumer-grade mobile experience that puts patients in control of their entire healthcare journey.", features: ["Appointment Booking", "Health Records", "Teleconsultation", "Medication Reminders"] },
  { label: "T-DOC App", title: "T-DOC App", icon: Stethoscope, image: appCareArtwork, tone: "emerald", to: ROUTES.tdoc, text: "Streamlined clinical workflows that give physicians more time for patients and less time on paperwork.", features: ["AI-Assisted Diagnosis", "Patient History", "e-Prescriptions", "Video Consultation"] },
  { label: "CM/CCM App", title: "CM/CCM App", icon: HeartPulse, image: appDoctorArtwork, tone: "violet", to: ROUTES.cmccm, text: "Purpose-built tools that help Care Managers and Clinical Care Managers coordinate permitted care workflows.", features: ["Care plans", "Patient follow-up", "Assessment workflows", "Team coordination"] },
];

const applicationThemes = {
  blue: { selectedTab: "border border-white/90 bg-white/45 text-[#07564d]", badge: "bg-white/15 text-white", chip: "border-white/25 bg-white/10 text-white", button: "!bg-white !text-[#07564d] hover:!bg-blue-50", imageHalo: "bg-blue-100/20" },
  emerald: { selectedTab: "border border-white/80 bg-white/35 text-[#0d7651]", badge: "bg-white/15 text-white", chip: "border-white/25 bg-white/10 text-white", button: "!bg-white !text-[#2860cf] hover:!bg-blue-50", imageHalo: "bg-blue-100/20" },
  violet: { selectedTab: "border border-white/80 bg-white/35 text-[#6541a5]", badge: "bg-white/15 text-white", chip: "border-white/25 bg-white/10 text-white", button: "!bg-white !text-[#2860cf] hover:!bg-blue-50", imageHalo: "bg-blue-100/20" },
};

const thosFeatures = [
  { icon: Cloud, title: "Cloud Infrastructure", color: "text-[#2563eb]", badge: "bg-blue-100/70" },
  { icon: Cpu, title: "AI & Machine Learning", color: "text-[#10b981]", badge: "bg-emerald-100/70" },
  { icon: Database, title: "Health Data Layer", color: "text-[#9333ea]", badge: "bg-purple-100/70" },
  { icon: Lock, title: "Enterprise Security", color: "text-[#eab308]", badge: "bg-amber-100/70" },
  { icon: Activity, title: "Real-time Analytics", color: "text-[#f43f5e]", badge: "bg-rose-100/70" },
  { icon: Network, title: "Interoperability", color: "text-[#6366f1]", badge: "bg-indigo-100/70" },
];

const partnerImages = [
  { src: partnerHealthcareImage, alt: "Healthcare providers and clinical team", title: "Healthcare Providers", description: "Clinics, hospitals, and specialists" },
  { src: partnerTechnologyImage, alt: "Healthcare technology partners", title: "Technology Partners", description: "Software and device integrations" },
  { src: partnerHospitalImage, alt: "Modern hospital building", title: "Hospitals", description: "Large health systems and networks" },
  { src: partnerResearchImage, alt: "Clinical research laboratory", title: "Researchers", description: "Academic and clinical research partners" },
  { src: partnerInvestorImage, alt: "Healthcare investment and analytics", title: "Investors", description: "Strategic and financial partners" },
  { src: partnerGovernmentImage, alt: "Government health institution", title: "Governments", description: "National and regional health authorities" },
];

const organizationReasons = [
  { icon: Network, title: "Connected Healthcare", text: "Every stakeholder in your care network works from a single source of truth, eliminating silos and miscommunication." },
  { icon: HeartPulse, title: "Continuous Patient Care", text: "From appointment to recovery, monitoring never stops. Proactive alerts prevent complications before they escalate." },
  { icon: Layers3, title: "Digital Operations", text: "Replace manual, paper-based processes with automated digital workflows that scale with your organization." },
  { icon: Workflow, title: "Smarter Coordination", text: "AI-powered care coordination automatically assigns tasks to the CM/CCM member at the right time. It also helps structure your care plan efficiently." },
  { icon: Heart, title: "Better Patient Experience", text: "Consumer-grade digital experiences that patients love lead to higher engagement and better health outcomes." },
  { icon: Building2, title: "Scalable Enterprise Platform", text: "Built for enterprise from day one. Deploy across hundreds of facilities with consistent governance and security." },
];

const infrastructureStages = [
  { eyebrow: "Intake", title: "Clinical Data Collection", kind: "single" },
  { title: "Personal Gadget Data", title2: "Care @ Home HES", title3: "Telth AI Medical Centers", title4: "Telth Powered Hospitals & Clinics", kind: "stack" },
  { title: "G-Med ID", title2: "P³DSC", kind: "core" },
  { eyebrow: "Care Team", title: "Physician", title2: "CM/CCM", kind: "stack" },
  { title: "Perception", title2: "Advance Labs", title3: "Telth Hospital", kind: "stack" },
  { eyebrow: "Follow-up Care", title: "Medicine’s Delivery", kind: "single" },
];

function CareInfrastructureFlow() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="care-infrastructure-title">
      <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-[70px]">
        <Reveal className="text-center">
          <h2 id="care-infrastructure-title" className="font-serif text-[30px] font-medium text-black sm:text-[38px] lg:text-[30px]">Telth care <span className="text-[#0b5fff]">Infrastructure</span></h2>
        </Reveal>
        <div className="infra-flow-grid mx-auto mt-12 w-full max-w-[1325px] gap-4 lg:mt-[70px] lg:gap-8">
          {infrastructureStages.map((stage, index) => (
            <div key={`${stage.title}-${index}`} style={{ animationDelay: `${index * 110}ms` }} className={`infra-flow-step infra-flow-step-${index} relative flex min-w-0 items-center justify-center text-center ${stage.kind === "stack" ? "infra-flow-stack min-h-[210px] flex-col gap-2.5 rounded-[12px] border border-[#dbe5f4] bg-[#e6eef9] p-4 shadow-[0_4px_14px_rgba(34,54,84,.14)] sm:p-5" : stage.kind === "core" ? "infra-flow-core h-[118px] w-[118px] rounded-full border-[7px] border-[#dce9ff] bg-[#2865e8] px-2 text-white shadow-[0_0_0_2px_#a8c8ff,0_8px_18px_rgba(25,77,180,.32)] sm:h-[150px] sm:w-[150px]" : "infra-flow-single min-h-[72px] rounded-[11px] bg-[#2865e8] px-3 text-white shadow-[0_4px_12px_rgba(40,101,232,.35)]"}`}>
              {stage.kind === "stack" ? <>{stage.eyebrow && <span className="mb-1 text-[14px] text-[#72809c] lg:text-[12px]">{stage.eyebrow}</span>}{[stage.title, stage.title2, stage.title3, stage.title4].filter(Boolean).map((label) => <span key={label} className="flex min-h-[52px] w-full items-center justify-center rounded-[9px] bg-white px-2 text-[13px] font-medium text-[#172033] sm:text-[15px] lg:text-[13px]">{label}</span>)}</> : <span className="relative z-10 text-[13px] leading-[1.35] sm:text-[15px] lg:text-[13px]"><span className={`block ${stage.kind === "single" ? "text-[#ffc15c]" : "text-white/75"}`}>{stage.eyebrow}</span><span className="font-medium">{stage.title}{stage.title2 && <><br />{stage.title2}</>}</span></span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const stakeholders = [
  { icon: Building2, title: "Hospitals" }, { icon: HomeIcon, title: "Clinics" },
  { icon: Stethoscope, title: "Healthcare Providers" }, { icon: Users, title: "Employers" },
  { icon: Building2, title: "Government" }, { icon: FileText, title: "Research Organizations" },
  { icon: Activity, title: "Healthcare Startups" }, { icon: HomeIcon, title: "Home Healthcare" },
];

function IntegratedResponseDiagram() {
  return (
    <div className="relative mx-auto mt-1 w-full max-w-[800px]">
      <img
        src={integratedResponseArtwork}
        alt="Connected care model showing preventive care, organized health information, continuous follow-up, care coordination, connected measurements, clinician-led decisions, and AI-assisted workflows."
        loading="lazy"
        decoding="async"
        className="block h-auto w-full object-contain"
      />
    </div>
  );
}

export default function HomePageRedesign() {
  const [activeApplication, setActiveApplication] = useState(1);
  const [litThosCount, setLitThosCount] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sequenceTimer = window.setInterval(() => {
      setLitThosCount((current) => (current >= thosFeatures.length ? 0 : current + 1));
    }, 1300);

    return () => window.clearInterval(sequenceTimer);
  }, []);
  const application = applications[activeApplication];
  const ApplicationIcon = application.icon;
  const applicationTheme = applicationThemes[application.tone as keyof typeof applicationThemes];

  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <Container className="w-full max-w-[1800px] px-5 pb-0 pt-16 sm:px-8 sm:pt-20 lg:px-[100px] lg:pt-[88px]">
          <Reveal className="mx-auto max-w-[1000px] text-center">
            <h1 className="font-serif text-[34px] font-medium leading-[1.24] text-black sm:text-[42px] lg:text-[40px] lg:leading-[1.3]">
              Connected care Everywhere<br />Everyone
            </h1>
            <p className="mt-6 text-[17px] font-medium leading-[1.55] text-black sm:mt-8 sm:text-[21px] lg:mt-7 lg:text-[22px]">
              Technology Enabled - Data Driven - Clinician Guided - Community Connected
            </p>
          </Reveal>

          <Reveal delay={100} className="mx-auto mt-9 grid max-w-[1560px] gap-6 lg:mt-[52px] lg:grid-cols-2 lg:gap-0">
            <p className="text-center text-[15px] leading-[1.75] text-[#303030] sm:text-[17px] lg:pr-10 lg:text-left lg:text-[16px] lg:leading-[1.9]">
              TELTH is an integrated global healthcare technology and services ecosystem connecting medical innovation, artificial intelligence, connected diagnostics, healthcare professionals, community care, healthcare memberships and responsible commerce.
            </p>
            <p className="border-[#b9b9b9] text-center text-[15px] leading-[1.75] text-[#303030] sm:text-[17px] lg:border-l lg:pl-10 lg:text-left lg:text-[16px] lg:leading-[1.9]">
              Our vision is to move healthcare from reactive, hospital-centric treatment towards predictive, preventive, precise, personalized and continuous smart care, bringing advanced healthcare innovation within reach of more people and communities.
            </p>
          </Reveal>

          <Reveal delay={180} className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5 lg:mt-8">
            <Btn to={ROUTES.partnership} className="!min-h-[50px] !rounded-[12px] !bg-[#0b5fff] !px-8 !text-[15px] !shadow-none hover:!bg-[#084ed1] sm:!min-h-[60px] sm:!px-12 sm:!text-[18px] lg:!min-h-[48px] lg:!px-10 lg:!text-[16px]">
              Work with telth
            </Btn>
            <Btn to={ROUTES.technology} className="!min-h-[50px] !rounded-[12px] !bg-[#0b5fff] !px-8 !text-[15px] !shadow-none hover:!bg-[#084ed1] sm:!min-h-[60px] sm:!px-12 sm:!text-[18px] lg:!min-h-[48px] lg:!px-10 lg:!text-[16px]">
              Discover Our Technologies
            </Btn>
          </Reveal>

        </Container>
        <div className="mx-auto mt-7 w-full max-w-[1800px] sm:mt-8 lg:mt-[30px]">
          <Reveal delay={220}>
            <HomeHeroCarousel />
          </Reveal>
        </div>
      </section>

      <section className="bg-white pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-8">
        <div className="mx-auto w-full max-w-[1660px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-10 rounded-[28px] bg-[#e6edf9] px-6 py-8 sm:gap-12 sm:px-10 sm:py-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[40px] lg:px-[52px] lg:py-[44px]">
            <Reveal dir="left">
              <h2 className="max-w-[790px] font-serif text-[30px] font-medium leading-[1.16] text-black sm:text-[38px] lg:text-[32px]">
                Healthcare Has Advanced.
                <span className="mt-1 block whitespace-nowrap text-[28px] leading-[1.18] text-[#2b63ee] sm:text-[36px] lg:text-[32px]">
                  The Healthcare Journey Is Still Fragmented.
                </span>
              </h2>
              <div className="mt-6 max-w-[810px] space-y-5 text-[16px] leading-[1.8] text-black sm:text-[18px] lg:mt-8 lg:text-[16px] lg:leading-[1.8]">
                <p>
                  Medical science has transformed diagnosis, treatment and disease management. Imaging, laboratory testing, pharmaceuticals, wearables, artificial intelligence and digital health offer unprecedented possibilities. Yet patients still navigate disconnected hospitals, laboratories, pharmacies, specialists and home-care services. Health records may be scattered, preventive care delayed and chronic conditions insufficiently supported between appointments.
                </p>
                <p>
                  The challenge is not simply to invent more technologies; it is to connect appropriate technologies, qualified clinical expertise, relevant information and practical services. TELTH is working to connect what healthcare has left apart not to replace physicians or hospitals, but to support them through integrated information, intelligent workflows and accessible delivery models.
                </p>
              </div>
            </Reveal>

            <Reveal dir="right" delay={100}>
              <div className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[30px] bg-[#0b0d13] shadow-[0_24px_60px_rgba(14,22,46,0.16)]">
                <img src={journeyAnimation} alt="A glowing diagnostic ring representing connected healthcare technology" loading="lazy" decoding="async" className="h-full w-full object-cover object-center" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white pt-4 pb-10 sm:pt-5 sm:pb-12 lg:pt-6 lg:pb-14">
        <Container>
          <Reveal className="text-center">
            <h2 className="font-serif text-[26px] font-medium text-black sm:text-[32px] lg:text-[26px]">
              Our <span className="text-[#0b5fff]">Integrated Response</span>
            </h2>
          </Reveal>
          <IntegratedResponseDiagram />
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-0">
          <div className="grid items-center gap-8 lg:grid-cols-[1.63fr_1fr] lg:gap-[90px]">
            <Reveal dir="left" className="h-full">
              <div className="flex h-full min-h-[390px] flex-col rounded-[26px] border border-[#f0f1f3] bg-white px-7 py-7 shadow-[0_0_18px_rgba(25,32,45,0.22)] sm:px-10 sm:py-10 lg:min-h-[460px] lg:px-[30px] lg:py-[36px]">
                <p className="font-open text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0b5fff] sm:text-[15px]">Our Solution</p>
                <h2 className="mt-4 font-serif text-[30px] font-medium leading-[1.18] text-black sm:text-[36px] lg:mt-3 lg:text-[28px]">
                  One Connected<br /><span className="text-[#0b5fff]">Healthcare Ecosystem</span>
                </h2>
                <p className="mt-5 text-[16px] leading-[1.8] text-black sm:text-[18px] lg:mt-4 lg:text-[15px] lg:leading-[1.8]">
                  Healthcare is more than treatment. It’s about people, trust, and feeling supported when it matters most. Telth brings patients, providers, care managers, technology, and healthcare services closer together through one intelligent ecosystem, making every step of the care journey simpler, more personal, and more connected.
                </p>
                <Btn to={ROUTES.ecosystem} className="mt-auto self-start !min-h-[48px] !rounded-[10px] !bg-[#0b5fff] !px-5 !text-[14px] !shadow-none">Explore Ecosystem</Btn>
              </div>
            </Reveal>
            <Reveal dir="right" delay={100}>
              <div className="relative mx-auto h-[390px] w-full max-w-[550px] sm:h-[460px] lg:h-[460px] lg:max-w-none">
                <div aria-hidden="true" className="absolute inset-x-[8%] top-[15%] h-[65%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,230,238,0.22),rgba(129,164,255,0.17)_48%,transparent_75%)] blur-xl" />
                <div className="absolute bottom-[3%] left-[1%] z-30 w-[45%] max-w-[195px] overflow-hidden rounded-[18px] border-[4px] border-[#111827] bg-white shadow-[0_12px_28px_rgba(18,28,60,0.2)]">
                  <img src={appCareArtwork} alt="Care team appointment app screen" loading="lazy" decoding="async" className="aspect-[0.46] w-full object-cover object-top" />
                </div>
                <div className="absolute left-[25%] top-[0%] z-20 w-[46%] max-w-[195px] overflow-hidden rounded-[18px] border-[4px] border-[#111827] bg-white shadow-[0_16px_34px_rgba(18,28,60,0.25)]">
                  <img src={appDoctorArtwork} alt="Care team app screen" loading="lazy" decoding="async" className="aspect-[0.46] w-full object-cover object-top" />
                </div>
                <div className="absolute bottom-[3%] right-0 z-10 w-[45%] max-w-[195px] overflow-hidden rounded-[18px] border-[4px] border-[#111827] bg-white shadow-[0_12px_28px_rgba(18,28,60,0.2)]">
                  <img src={appPatientArtwork} alt="Patient appointment app screen" loading="lazy" decoding="async" className="aspect-[0.46] w-full object-cover object-top" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CareInfrastructureFlow />

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:pb-24 lg:pt-[114px]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#eaf2ff] blur-3xl" />
        <Container>
          <Reveal className="text-center">
            <p className="font-open text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0b5fff]">Core Solutions</p>
            <h2 className="mt-5 font-serif text-[30px] font-medium leading-[1.15] text-[#111a32] sm:text-[36px] lg:text-[30px]">
              <span className="text-[#0b5fff]">Four Pillars</span> of Connected Care
            </h2>
          </Reveal>
          <ConnectedCareModels />
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1190px] items-stretch gap-7 px-5 sm:px-8 lg:grid-cols-[0.83fr_1fr] lg:gap-10 lg:px-0 xl:gap-[56px]">
          <Reveal dir="left" className="h-full">
            <div className="relative mx-auto aspect-square w-full max-w-[680px] overflow-hidden rounded-[38px] sm:rounded-[48px]">
              <img src={carePlanArtwork} alt="Care professional reviewing a care plan with an older member" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal dir="right" delay={100} className="h-full">
            <div className="flex h-full min-h-[540px] flex-col rounded-[34px] border border-[#f1f1f1] bg-white p-7 shadow-[inset_0_0_0_1px_rgba(15,23,42,.04),0_0_14px_rgba(15,23,42,.16)] sm:rounded-[40px] sm:p-9 lg:min-h-0 lg:p-8">
              <p className="font-open text-[13px] font-semibold uppercase tracking-[0.16em] text-[#2867ff] sm:text-[14px]">Care Plan</p>
              <h2 className="mt-4 font-serif text-[29px] font-normal leading-[1.18] text-black sm:text-[34px] lg:text-[30px]">
                Healthcare services.<br /><span className="text-[#2867ff]">Connected</span> around our members.
              </h2>
              <p className="mt-8 rounded-[34px] bg-gradient-to-br from-[#f7f8fa] to-[#fbfdff] px-7 py-8 text-[16px] leading-[1.75] text-black sm:px-10 sm:py-10 sm:text-[18px] lg:mt-7 lg:px-10 lg:py-8 lg:text-[16px]">
                Telth Healthcare Private Limited is a healthcare company bringing health checks, doctor consultations, care coordination and wellness support into one membership experience.
              </p>
              <Btn to={ROUTES.ecosystem} className="mt-auto self-start !min-h-[56px] !rounded-[13px] !bg-[#0b5fff] !px-7 !py-3 !text-[16px] !font-medium !shadow-none hover:!bg-[#084ed1] sm:!min-h-[60px] sm:!px-8 sm:!text-[18px] lg:!min-h-[48px] lg:!px-6 lg:!text-[16px]">
                Explore Ecosystem
              </Btn>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-[#94bdf8] via-[#80abf1] to-[#4f89f2] py-12 sm:py-14 lg:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#8cb6ff]/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-14 top-0 h-36 w-36 rounded-full border border-white/45" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full border border-white/45" />
        <Container>
          <Reveal className="text-center">
            <p className="font-serif text-[16px] font-bold uppercase tracking-[0.12em] text-[#111827] sm:text-[17px]">Platform</p>
            <h2 className="mt-2 font-serif text-[28px] font-bold leading-tight tracking-[-0.015em] text-[#080b12] sm:text-[34px]">Four Purpose Built Applications</h2>
          </Reveal>
          <div className="mx-auto mt-6 flex max-w-max flex-wrap justify-center gap-2 rounded-full border border-white/70 bg-white/55 p-1.5 shadow-sm backdrop-blur lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none" role="tablist" aria-label="TELTH applications">
            {applications.map(({ label, icon: Icon, tone }, index) => (
              <button key={label} id={`application-tab-${index}`} type="button" role="tab" aria-selected={activeApplication === index} aria-controls="application-panel" onClick={() => setActiveApplication(index)} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold transition sm:min-h-[52px] sm:px-6 sm:text-[16px] lg:min-h-[48px] lg:min-w-[180px] lg:justify-center lg:px-5 lg:text-[15px] ${activeApplication === index ? `${applicationThemes[tone as keyof typeof applicationThemes].selectedTab} shadow-lg` : "border border-white/25 bg-[#4d80d3]/45 text-white/80 hover:bg-white/25 hover:text-white"}`}>
                <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <Reveal key={application.title} delay={80}>
            <div id="application-panel" role="tabpanel" aria-labelledby={`application-tab-${activeApplication}`} className="mx-auto mt-5 max-w-[1020px] rounded-[26px] border border-white/30 bg-gradient-to-br from-[#7799d6] via-[#648bd2] to-[#6087cf] p-4 text-white shadow-[0_18px_50px_rgba(42,90,170,0.2)] sm:p-6 lg:px-[64px] lg:py-5">
              <div className="grid min-h-[390px] items-center gap-5 px-1 py-1 sm:px-2 lg:min-h-[410px] lg:grid-cols-[minmax(0,1fr)_190px] lg:gap-8">
                <div className="flex h-full max-w-[560px] flex-col justify-start lg:py-2">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${applicationTheme.badge} lg:h-14 lg:w-14`}><ApplicationIcon className="h-5 w-5 lg:h-7 lg:w-7" aria-hidden="true" /></span>
                  <h3 className="mt-4 font-serif text-[26px] font-bold text-white sm:text-[32px] lg:mt-4 lg:text-[34px]">{application.title}</h3>
                  <p className="mt-3 max-w-[560px] text-[15px] leading-[1.6] text-white sm:text-[17px] lg:mt-3 lg:text-[16px] lg:leading-[1.65]">{application.text}</p>
                  <div className="mt-4 flex max-w-[500px] flex-wrap gap-2.5 lg:mt-5 lg:gap-2">{application.features.map((feature) => <span key={feature} className={`rounded-full border px-3.5 py-1.5 text-[12px] sm:text-[14px] lg:px-3 lg:py-1.5 lg:text-[13px] ${applicationTheme.chip}`}>{feature}</span>)}</div>
                  <Btn to={application.to} arrow className={`mt-6 self-start !min-h-[46px] !rounded-[11px] !px-5 !py-2 !text-[14px] md:mt-auto lg:!mt-6 lg:!min-h-[44px] lg:!px-6 lg:!py-2 lg:!text-[15px] ${applicationTheme.button}`}>Explore {application.title}</Btn>
                </div>
                <div key={application.title} className="application-phone-enter relative mx-auto w-full max-w-[200px] lg:max-w-[190px] lg:mx-0">
                  <div aria-hidden="true" className={`absolute -inset-3 rounded-[30px] blur-xl ${applicationTheme.imageHalo}`} />
                  <img src={application.image} alt={`${application.title} app screen preview`} loading="lazy" decoding="async" className="relative aspect-[0.45] w-full rounded-[20px] border-[3px] border-white bg-white object-cover object-top shadow-[0_10px_24px_rgba(29,57,105,0.22)] transition duration-500 hover:-translate-y-1 hover:rotate-1 hover:shadow-[0_16px_30px_rgba(29,57,105,0.3)]" />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <Reveal className="text-center"><p className="font-open text-[14px] font-semibold uppercase tracking-[0.16em] text-[#2860e9] sm:text-[17px]">Why Telth</p><h2 className="mt-4 font-serif text-[30px] font-medium leading-[1.2] text-black sm:text-[36px]">Why Healthcare Organizations<br />Choose <span className="text-[#2860e9]">Telth</span></h2></Reveal>
          <div className="mx-auto mt-12 grid max-w-[1124px] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">{organizationReasons.map(({ icon: Icon, title, text }, index) => <Reveal key={title} delay={index * 45} className="h-full"><article className="relative isolate h-full min-h-[260px] overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_55%_63%,#0b3f9e_0%,#061532_37%,#000_72%)] px-6 pb-7 pt-6 text-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(19,64,155,.24)] sm:min-h-[298px] sm:px-9 sm:pt-8 lg:min-h-[238px] lg:px-6 lg:pb-6 lg:pt-6"><div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[34%] bg-gradient-to-t from-[#858187]/90 to-transparent" /><span className="flex h-[60px] w-[60px] items-center justify-center rounded-[15px] bg-[#303030] text-white lg:h-12 lg:w-12 lg:rounded-xl"><Icon className="h-8 w-8 lg:h-6 lg:w-6" strokeWidth={1.6} aria-hidden="true" /></span><h3 className="mt-6 font-serif text-[19px] font-semibold leading-tight text-white sm:text-[22px] lg:mt-4 lg:text-[18px]">{title}</h3><p className="mt-3 text-[14px] leading-[1.65] text-white sm:text-[16px] lg:mt-2 lg:text-[14px] lg:leading-[1.55]">{text}</p></article></Reveal>)}</div>
        </Container>
      </section>

      <section className="overflow-hidden bg-white py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[1660px] items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-0">
          <Reveal dir="left" className="h-full">
            <div className="flex min-h-[480px] flex-col justify-center rounded-[34px] bg-white px-7 py-10 shadow-[10px_0_22px_-10px_rgba(0,0,0,.35)] sm:min-h-[520px] sm:rounded-[48px] sm:px-12 lg:min-h-[560px] lg:rounded-[48px] lg:pl-[90px] lg:pr-[56px]">
              <p className="font-open text-[14px] font-bold uppercase tracking-[0.17em] text-[#2860e9] sm:text-[17px]">Powered by THOS</p>
              <h2 className="mt-6 max-w-[600px] font-serif text-[32px] font-medium leading-[1.35] text-[#111a32] sm:text-[40px] lg:text-[42px]">
                The <span className="text-[#2860e9]">Intelligent</span><br />Digital Foundation<br />of Healthcare
              </h2>
              <p className="mt-6 max-w-[620px] text-[15px] leading-[1.7] text-[#687794] sm:text-[17px] lg:text-[18px]">
                Telth brings patients, providers, care managers, technology, and healthcare services together through one intelligent ecosystem that simplifies every stage of the care journey.
              </p>
              <Btn to={ROUTES.thos} className="mt-7 self-start !min-h-[52px] !rounded-[12px] !bg-[#2860e9] !px-7 !text-[15px]">Explore THOS</Btn>
            </div>
          </Reveal>
          <Reveal dir="right" delay={90} className="h-full">
            <div className="relative min-h-[480px] overflow-hidden bg-white sm:min-h-[520px] lg:min-h-[560px] lg:rounded-[48px]">
              <div className="absolute inset-0 overflow-hidden rounded-l-[72px] bg-black lg:rounded-[48px]">
                <img src={thosArtwork} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="relative z-10 mx-auto grid max-w-[640px] grid-cols-2 gap-3 px-4 pt-5 sm:gap-4 sm:px-6 lg:pt-[56px]">
                {thosFeatures.map(({ icon: Icon, title, color, badge }, index) => (
                  <div key={title} className={`thos-feature-float ${index === 1 ? "thos-feature-green" : ""} ${index < litThosCount ? "thos-feature-lit" : ""} flex min-h-[108px] flex-col justify-between rounded-[18px] border border-white/30 bg-white/40 p-4 shadow-[0_2px_10px_rgba(63,100,155,.13)] backdrop-blur-sm sm:min-h-[140px] sm:p-5 lg:min-h-[132px] lg:p-5 ${index === 0 ? "border-[#9fc0ff]" : index === 1 ? "border-[#a6e8ce]" : ""}`}>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-[13px] ${badge} ${color} sm:h-12 sm:w-12`}>
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-semibold leading-tight text-[#0f172a] sm:text-[15px]">{title}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="relative z-10 text-center"><p className="font-open text-[14px] font-semibold uppercase tracking-[0.16em] text-[#2860e9] sm:text-[17px]">Built for</p><h2 className="mt-4 font-serif text-[30px] font-medium leading-[1.2] text-black sm:text-[38px]">Built for Every <span className="text-[#2860e9]">Stakeholder</span><br />in Healthcare</h2></Reveal>
          <div className="relative z-10 mx-auto mt-12 grid max-w-[982px] grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-[50px] lg:gap-y-[34px]">{stakeholders.map(({ icon: Icon, title }, index) => <Reveal key={title} delay={index * 35}><div className="flex min-h-[145px] flex-col items-center justify-center gap-4 rounded-[22px] border border-[#dbe6ff] bg-[#fdfdff] p-5 text-center text-[#17223d] shadow-[inset_0_0_18px_rgba(76,126,220,.14),0_8px_22px_rgba(43,94,180,.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[inset_0_0_20px_rgba(76,126,220,.2),0_12px_26px_rgba(43,94,180,.22)] sm:min-h-[180px] sm:gap-5 lg:min-h-[146px] lg:gap-3 lg:p-4"><Icon className="h-9 w-9 text-[#2860e9] sm:h-11 sm:w-11 lg:h-7 lg:w-7" strokeWidth={1.6} aria-hidden="true" /><h3 className="text-[14px] font-medium text-[#17223d] sm:text-[17px] lg:text-[13px]">{title}</h3></div></Reveal>)}</div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-white py-16 text-[#111827] sm:py-20">
        <Container>
          <Reveal className="text-center">
            <p className="font-open text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2860e9]">Partnerships</p>
            <h2 className="mx-auto mt-3 max-w-[900px] font-serif text-[30px] font-medium leading-[1.2] text-[#111] sm:text-[36px] lg:text-[28px]">
              Together we can build the future of connected healthcare.
            </h2>
            <div className="mx-auto mt-9 grid max-w-[912px] grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-[28px]">
              {partnerImages.map(({ src, alt, title, description }, index) => (
                <Reveal key={alt} delay={(index % 3) * 70}>
                  <div
                    tabIndex={0}
                    aria-label={`${title}: ${description}`}
                    className="group relative aspect-[1.5] overflow-hidden rounded-[20px] shadow-[0_8px_22px_rgba(23,50,94,.12)] outline-none transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(23,50,94,.2)] focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 sm:rounded-[24px]"
                  >
                    <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-black/70 px-4 py-2.5 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <p className="text-sm font-semibold leading-tight text-white">{title}</p>
                      <p className="mt-1 text-xs leading-snug text-white/80">{description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Btn to={ROUTES.partnership} className="mt-8 !rounded-[10px] !bg-[#2860e9] !px-8 !py-3">Become a Partner</Btn>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-0">
          <div className="relative mx-auto flex min-h-[430px] items-center justify-center overflow-hidden rounded-[30px] bg-gradient-to-br from-[#91bff7] via-[#73a2e4] to-[#36578f] px-6 py-16 text-center text-[#10254a] sm:min-h-[500px] sm:rounded-[40px] sm:px-12 lg:min-h-[454px] lg:px-16 lg:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-14 h-44 w-44 rounded-full border border-white/55 bg-white/10" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-14 h-48 w-48 rounded-full border border-white/45 bg-[#274980]/20" />
            <div aria-hidden="true" className="cta-orbit-dot absolute left-[19%] top-[42%] h-12 w-12 rounded-full border border-white/60" />
            <div aria-hidden="true" className="cta-orbit-dot cta-orbit-dot-delay absolute left-[23%] top-[61%] h-5 w-5 rounded-full border border-white/60" />
            <div aria-hidden="true" className="cta-orbit-dot absolute right-[19%] top-[42%] h-12 w-12 rounded-full border border-white/60" />
            <div aria-hidden="true" className="cta-orbit-dot cta-orbit-dot-delay absolute right-[23%] top-[61%] h-5 w-5 rounded-full border border-white/60" />
            <Reveal className="relative z-10 flex w-full flex-col items-center">
              <p className="font-open text-[13px] font-semibold uppercase tracking-[0.16em] text-[#163460] sm:text-[16px] lg:text-[14px]">Get Started</p>
              <h2 className="mt-7 max-w-[960px] font-serif text-[30px] font-medium leading-[1.2] text-[#10254a] sm:text-[40px] lg:text-[32px]">
                Build the Future of Connected Healthcare<br />With TELTH
              </h2>
              <p className="mt-7 max-w-[900px] text-[17px] leading-[1.55] text-[#10254a] sm:text-[21px] lg:text-[22px]">
                Explore the TELTH ecosystem, discover our technologies, or<br className="hidden sm:block" /> connect with us to explore a partnership.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:mt-8">
                <Btn to={ROUTES.ecosystem} className="!min-h-[62px] !rounded-[14px] !bg-[#0b5fff] !px-8 !text-[16px] !shadow-none hover:!bg-[#084ed1] sm:!min-h-[80px] sm:!min-w-[320px] sm:!text-[20px] lg:!min-h-[64px] lg:!min-w-[256px] lg:!text-[16px]">Explore Our Ecosystem</Btn>
                <Btn to={ROUTES.partnership} variant="white" className="!min-h-[62px] !rounded-[14px] !px-8 !text-[16px] !font-medium !text-[#0b5fff] !shadow-none sm:!min-h-[80px] sm:!min-w-[260px] sm:!text-[20px] lg:!min-h-[64px] lg:!min-w-[208px] lg:!text-[16px]">Work With Telth</Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
