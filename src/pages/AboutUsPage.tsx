import { useState } from "react";
import { Globe2, Handshake, LockKeyhole, MapPin, Search, UserRound, Workflow } from "lucide-react";
import { Btn, Eyebrow, Reveal, Section } from "../components/ui";
import { ROUTES } from "../lib/links";
import { IMG } from "../assets/slots";
import worldMap from "../assets/Map.png";

const PRINCIPLES = [
  { icon: UserRound, title: "Human Centered", text: "Every design decision starts with the person receiving care, their needs, dignity and lived experience." },
  { icon: Search, title: "Evidence Aware", text: "Our platform is based on evidence, using responsible language and honestly distinguishing proposed from proven." },
  { icon: Handshake, title: "Collaborative", text: "Telth grows through genuine partnerships with healthcare professionals, organisations and communities." },
  { icon: Globe2, title: "Globally Ambitious", text: "Designed from the outset for multinational, multilingual deployment across diverse healthcare contexts." },
  { icon: LockKeyhole, title: "Trustworthy", text: "Data governance, consent and patient safety are foundational to how we design and operate." },
  { icon: Workflow, title: "Responsible Progress", text: "We advance technology thoughtfully where it is safe, useful and accountable." },
];

const LOCATIONS = [
  {
    id: "us",
    country: "United States",
    company: "TELTH Holdings Inc.",
    detail: "International strategy, technology collaboration and corporate development.",
    position: "left-[16%] top-[32%]",
    card: "left-1/2 -translate-x-1/2",
  },
  {
    id: "uk",
    country: "United Kingdom",
    company: "TELTH Healthcare",
    detail: "Regional business development and international collaboration, subject to legal scope.",
    position: "left-[46%] top-[22%]",
    card: "left-1/2 -translate-x-1/2",
  },
  {
    id: "india",
    country: "India",
    company: "TELTH Healthcare Pvt. Ltd.",
    detail: "Operational coordination, training, technology initiatives and community market development, including Salem and proposed national engagement in Delhi.",
    position: "left-[73%] top-[48%]",
    card: "left-1/2 -translate-x-1/2",
  },
];

export default function AboutUsPage() {
  const [activeLocation, setActiveLocation] = useState<string | null>(null);

  return (
    <>
      <Section className="pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
        <div className="mx-auto w-full max-w-[1460px] px-7 sm:px-12 lg:px-0">
          <Reveal>
            <div className="relative flex min-h-[500px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-white px-6 py-12 text-center shadow-[inset_0_0_24px_rgba(0,0,0,.17),0_8px_30px_rgba(28,48,84,.06)] sm:min-h-[540px] sm:px-12 lg:min-h-[552px] lg:px-20 lg:py-14">
              <img src={IMG.blobTR} alt="" aria-hidden="true" className="pointer-events-none absolute -right-5 -top-5 w-24 opacity-80 sm:w-36 lg:w-44" />
              <img src={IMG.blobDL} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-5 -left-5 w-24 opacity-70 sm:w-36 lg:w-44" />
              <p className="font-serif text-[13px] font-semibold uppercase tracking-[0.12em] text-[#1763ff]">About Telth</p>
              <h1 className="mx-auto mt-6 max-w-[980px] font-serif text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#070707] sm:text-[38px] lg:text-[40px]">
                One Intelligent Ecosystem.<br />Every Dimension of Care.
              </h1>
              <p className="mx-auto mt-6 max-w-[1120px] text-[13px] leading-[1.85] text-[#202020] sm:text-[14px] lg:text-[15px]">
                TELTH is a global healthcare technology and services ecosystem dedicated to transforming reactive, hospital-centric healthcare into<br className="hidden lg:block" /> predictive, preventive, precise, personalized and continuous smart care.
              </p>
              <p className="mx-auto mt-5 max-w-[1160px] text-[13px] leading-[1.85] text-[#202020] sm:text-[14px] lg:text-[15px]">
                TELTH aims to bring advanced precision healthcare within reach of everyday individuals and families, not only those served by premium<br className="hidden lg:block" /> medical institutions. The 360° ecosystem combines connected medical devices, intelligent diagnostics, digital health infrastructure,<br className="hidden lg:block" /> professional medical expertise, community delivery, membership programmes and healthcare commerce.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="py-16 sm:py-20 lg:py-[88px]">
        <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-7 sm:px-12 lg:grid-cols-[1fr_1fr] lg:gap-[84px] lg:px-0">
          <Reveal>
            <Eyebrow>Our Healthcare Philosophy</Eyebrow>
            <h2 className="mt-6 max-w-[560px] font-serif text-[25px] font-semibold leading-[1.3] text-[#080808] sm:text-[29px]">
              Predict. Prevent.<br />Personalize. Connect.
            </h2>
            <p className="mt-5 max-w-[620px] text-[14px] leading-[1.8] text-[#262626] sm:text-[15px]">
              Use validated risk methods appropriately; encourage suitable screening and prevention; support care informed by individual clinical context; and connect patients, providers and technologies through coordinated workflows.
            </p>
          </Reveal>
          <div className="space-y-8 lg:space-y-7">
            <Reveal dir="right">
              <h2 className="font-serif text-[23px] font-semibold text-[#111827] sm:text-[25px]">Our Vision</h2>
              <p className="mt-3 text-[14px] leading-[1.8] text-[#262626] sm:text-[15px]">To bring advanced healthcare innovation to every community by connecting intelligent technologies, medical expertise and sustainable healthcare delivery into one accessible, personalized and continuous care ecosystem.</p>
            </Reveal>
            <Reveal dir="right" delay={100}>
              <h2 className="font-serif text-[23px] font-semibold text-[#111827] sm:text-[25px]">Our Mission</h2>
              <p className="mt-3 text-[14px] leading-[1.8] text-[#262626] sm:text-[15px]">To empower individuals with data-driven smart care, enable healthcare professionals through intelligent clinical and service infrastructure, and build a sustainable healthcare ecosystem in which better patient care and responsible provider growth advance together.</p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1460px] px-7 sm:px-12 lg:px-0">
          <Reveal>
            <div className="mx-auto max-w-[1320px] rounded-[18px] bg-gradient-to-r from-[#a8c9ff] via-[#8fb7fb] to-[#2f75ff] px-5 py-8 text-center sm:rounded-[20px] sm:px-10 sm:py-10 lg:px-14 lg:py-10">
              <h2 className="font-serif text-[22px] font-semibold leading-tight text-[#080808] sm:text-[25px]">Data Driven Care With Service Driven Revenue</h2>
              <div className="mx-auto mt-7 max-w-[1180px] rounded-[24px] border border-white/60 bg-white/30 px-5 py-5 text-[#16233e] sm:mt-8 sm:px-9 sm:py-6 lg:rounded-[28px] lg:px-12 lg:py-7">
                <p className="text-[13px] leading-[1.75] sm:text-[14px]">For care seekers, the model is designed to support appropriate, evidence-based assessments and personalized care rather than unnecessary tests or services.</p>
                <p className="mt-5 text-[13px] leading-[1.75] sm:text-[14px]">For physicians, clinics, pharmacies and care professionals, TELTH proposes service-driven revenue opportunities through T Pay Care Plans, Care@Home, connected monitoring, AI Kiosks, T Mart and NatLife.</p>
                <p className="mt-5 text-[13px] leading-[1.75] sm:text-[14px]">Commercial arrangements must remain transparent and must not influence clinical decisions.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-7 sm:px-12 lg:px-0">
          <Reveal>
            <h2 className="text-center font-serif text-[24px] font-semibold text-[#080808] sm:text-[28px]">Global corporate presence</h2>
          </Reveal>
          <div className="relative mx-auto mt-8 max-w-[1320px] sm:mt-10">
            <img src={worldMap} alt="World map showing TELTH's corporate presence in the United States, United Kingdom and India" className="block w-full" />
            {LOCATIONS.map((location) => (
              <div key={location.id} className={`group absolute z-10 ${location.position}`}>
                <button
                  type="button"
                  aria-label={`${location.country} location details`}
                  aria-expanded={activeLocation === location.id}
                  onClick={() => setActiveLocation(activeLocation === location.id ? null : location.id)}
                  onBlur={(event) => {
                    if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) setActiveLocation(null);
                  }}
                  className={`relative flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffc400] text-white shadow-[0_3px_9px_rgba(0,0,0,.2)] ring-[3px] ring-white transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:h-9 sm:w-9 ${activeLocation === location.id ? "scale-110" : ""}`}
                >
                  <MapPin size={22} fill="currentColor" strokeWidth={2.4} />
                </button>
                <div className={`absolute ${location.card} top-9 w-[190px] rounded-[10px] border border-[#f1ca49] bg-white px-3 py-2.5 text-center text-[10px] leading-[1.45] text-[#222] shadow-[0_3px_9px_rgba(0,0,0,.17)] sm:w-[220px] sm:text-[11px]`}>
                  <strong className="block font-semibold">{location.country}</strong>
                  <span className="mt-1 block font-semibold">{location.company}</span>
                  <span className="mt-1.5 block">{location.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <div className="mx-auto w-full max-w-[1460px] px-7 sm:px-12 lg:px-0">
          <Reveal>
            <div className="mx-auto flex min-h-[150px] max-w-[1320px] flex-col items-center justify-center rounded-[24px] bg-white px-6 py-8 text-center shadow-[inset_0_0_22px_rgba(0,0,0,.18),0_6px_22px_rgba(0,0,0,.05)] sm:min-h-[176px] sm:px-10">
              <h2 className="font-serif text-[24px] font-semibold text-[#ff4b4b] sm:text-[27px]">Governance and Responsibility</h2>
              <p className="mx-auto mt-3 max-w-[1160px] text-[12px] leading-[1.75] text-[#ff5555] sm:text-[13px]">TELTH’s approach emphasizes patient safety, clinical accountability, privacy, cybersecurity, regulatory compliance, ethical commerce and transparent representation of research, product readiness and institutional affiliations.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-white py-14 sm:py-16 lg:py-[76px]">
        <div className="mx-auto w-full max-w-[1460px] px-7 sm:px-12 lg:px-0">
          <Reveal className="text-center">
            <p className="font-serif text-[12px] font-semibold uppercase tracking-[0.13em] text-[#1763ff] sm:text-[13px]">What Makes Telth Different</p>
            <h2 className="mt-3 font-serif text-[24px] font-medium text-[#101010] sm:text-[27px]">Our Principles</h2>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-[1240px] gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-7">
            {PRINCIPLES.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={(index % 3) * 70} className="h-full">
                <article className="principle-card relative isolate flex h-full min-h-[215px] flex-col overflow-hidden rounded-[18px] bg-[radial-gradient(ellipse_at_72%_70%,#1043aa_0%,#07152f_42%,#000_76%)] px-5 py-5 text-white shadow-[0_8px_22px_rgba(0,0,0,.12)] sm:min-h-[235px] sm:px-6 sm:py-6 lg:min-h-[270px] lg:px-7 lg:py-7">
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[30%] bg-gradient-to-t from-[#858187]/90 to-transparent" />
                  <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#303030] text-white sm:h-[48px] sm:w-[48px]">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-[16px] font-semibold leading-tight text-white sm:text-[17px]">{title}</h3>
                  <p className="mt-2 text-[12px] leading-[1.65] text-white sm:text-[13px]">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto w-full max-w-[1420px] px-7 sm:px-12 lg:px-0">
          <Reveal dir="zoom">
            <div className="about-cta relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-br from-[#91b8f3] via-[#78a5e9] to-[#385e9d] px-6 py-12 text-center text-[#10264b] sm:min-h-[340px] sm:rounded-[30px] sm:px-12 lg:min-h-[370px]">
              <div aria-hidden="true" className="pointer-events-none absolute -left-14 -top-14 h-36 w-36 rounded-full border border-white/45 bg-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-14 -right-10 h-36 w-36 rounded-full border border-white/45 bg-[#274980]/20" />
              <div aria-hidden="true" className="about-cta-orbit absolute left-[18%] top-[43%] h-8 w-8 rounded-full border border-white/65 sm:h-12 sm:w-12" />
              <div aria-hidden="true" className="about-cta-orbit about-cta-orbit-delay absolute right-[18%] top-[43%] h-8 w-8 rounded-full border border-white/65 sm:h-12 sm:w-12" />
              <h2 className="relative font-serif text-[24px] font-semibold leading-tight sm:text-[28px]">Ready to Start a Conversation?</h2>
              <p className="relative mt-5 max-w-[680px] text-[14px] leading-[1.6] sm:text-[16px]">Whether you are a healthcare organization, partner or individual we'd love to hear from you.</p>
              <div className="relative mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
                <Btn to={ROUTES.enquiry} className="!min-h-[50px] !min-w-[190px] !rounded-[10px] !bg-[#0b5fff] !px-6 !text-[14px] !font-medium !shadow-none hover:!bg-[#084ed1]">Start a Conversation</Btn>
                <Btn to={ROUTES.ecosystem} variant="white" className="!min-h-[50px] !min-w-[190px] !rounded-[10px] !px-6 !text-[14px] !font-medium !text-[#0b5fff] !shadow-none">Explore Our Solutions</Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
