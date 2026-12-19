import CtaBand from "../components/CtaBand";
import { Cpu, Stethoscope, Globe2, PanelsTopLeft, FlaskConical, Scale } from "lucide-react";
import { Container, Reveal, Section } from "../components/ui";
import { IMG } from "../assets/slots";
import { EXTERNAL } from "../lib/links";

const VALUES = [
  "We build technology that serves people.",
  "We are honest about what we know and transparent about what we do not.",
  "We move thoughtfully with ambition and responsibility in equal measure.",
  "We build diverse, inclusive teams that reflect the communities we serve.",
];

const TEAMS = [
  { icon: Cpu, title: "Engineering & Technology", text: "Platform engineers, mobile developers, AI/ML researchers and DevOps professionals building THOS and the Telth applications." },
  { icon: Stethoscope, title: "Clinical & Care", text: "Clinical leads, care managers, health professionals and patient safety specialists ensuring our platform is clinically sound." },
  { icon: Globe2, title: "Growth & Partnerships", text: "Business development, partnerships, market expansion and ecosystem growth across our target geographies." },
  { icon: PanelsTopLeft, title: "Product & Design", text: "Product managers, UX researchers and designers creating human-centered digital experiences." },
  { icon: FlaskConical, title: "Data & Research", text: "Data scientists, research analysts and evidence specialists supporting responsible platform development." },
  { icon: Scale, title: "Governance & Compliance", text: "Legal, compliance, data governance and regulatory specialists ensuring we operate responsibly." },
];

export default function Careers() {
  return <>
    <div className="mx-auto mt-5 w-full max-w-[1680px] px-5 sm:px-8 lg:px-10">
      <div style={{ boxShadow: "0 3px 12px rgba(15,23,42,.12), inset 0 2px 10px rgba(15,23,42,.2)" }} className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#f2f2f2] bg-white px-6 py-14 text-center sm:min-h-[405px] sm:px-12">
        <img src={IMG.blobTR} alt="" aria-hidden="true" className="pointer-events-none absolute -right-5 -top-5 w-24 opacity-80 sm:w-36 lg:w-40" />
        <img src={IMG.blobDL} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-5 -left-5 w-24 opacity-80 sm:w-36 lg:w-40" />
        <Reveal>
          <p className="font-franklin text-[12px] font-medium uppercase tracking-[0.1em] text-blue-600 underline underline-offset-4">Careers</p>
          <h1 className="mx-auto mt-7 max-w-[700px] font-franklin text-[32px] font-semibold leading-[1.28] text-black sm:text-[40px]">Build Systems of Care That<br className="hidden sm:block" /> Feel More Human</h1>
          <p className="mx-auto mt-6 max-w-[1100px] text-[13px] leading-[1.8] text-neutral-500 sm:text-[15px]">Join a team designing the infrastructure for a more connected, coordinated and human-centered healthcare future — across engineering,<br className="hidden xl:block" /> clinical, research, partnerships and beyond.</p>
        </Reveal>
      </div>
    </div>

    <Section className="bg-white py-16 sm:py-20 lg:pb-20 lg:pt-[176px]">
      <Container>
        <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <Reveal className="pt-10">
            <p className="font-franklin text-[12px] font-medium uppercase tracking-[0.1em] text-blue-600">Why Telth</p>
            <div className="mt-8 max-w-[660px] space-y-4 text-[13px] leading-[1.8] text-neutral-800 sm:text-[14px]">
              <p>At Telth, your work directly contributes to making healthcare more connected, more accessible and more human for individuals and families around the world.</p>
              <p>We are a team of people who care about the quality of what we build, about the people who use it, and about doing the right thing even when it is harder.</p>
            </div>
          </Reveal>
          <Reveal dir="right">
            <p className="font-franklin text-[12px] font-medium uppercase tracking-[0.1em] text-blue-600">What We Value</p>
            <ol style={{ display: "grid", rowGap: 14 }} className="mt-8">
              {VALUES.map((value, i) => <li key={value} style={{ display: "grid", gridTemplateColumns: "28px minmax(0, 1fr)", alignItems: "start", columnGap: 12 }}>
                <span style={{ display: "flex", width: 28, height: 28, alignItems: "center", justifyContent: "center", borderRadius: 9999, marginTop: 1 }} className="bg-gradient-to-br from-blue-600 to-teal-500 text-[11px] font-bold text-white">{i + 1}</span>
                <p className="text-[13px] leading-[1.55] text-neutral-800">{value}</p>
              </li>)}
            </ol>
          </Reveal>
        </div>
      </Container>
    </Section>

    <Section className="bg-white py-14 sm:py-16 lg:py-[72px]">
      <Container>
        <div className="text-center">
          <p className="text-center font-franklin text-[12px] font-medium uppercase tracking-[0.1em] text-blue-600">Teams</p>
          <h2 className="mt-3 font-franklin text-[24px] font-medium leading-tight text-black sm:text-[28px]">Where You Might Fit</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1280px] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {TEAMS.map(({ icon: Icon, title, text }) =>
            <article key={title} style={{ background: "radial-gradient(ellipse at 50% 75%, #124bb1 0%, #061a40 37%, #000 73%)" }} className="h-full min-h-[298px] overflow-hidden rounded-[14px] px-5 pb-6 pt-5 text-white shadow-sm sm:px-6">
              <span style={{ display: "flex", width: 38, height: 38, minWidth: 38, alignItems: "center", justifyContent: "center", borderRadius: 10, background: "rgba(255,255,255,.2)" }} className="text-white"><Icon size={19} strokeWidth={1.8} /></span>
              <h3 className="mt-5 font-franklin text-[14px] font-semibold text-white sm:text-[15px]">{title}</h3>
              <p className="mt-2 text-[11px] leading-[1.65] text-white sm:text-[12px]">{text}</p>
            </article>
          )}
        </div>
      </Container>
    </Section>

    <Section className="bg-white py-12 sm:py-16 lg:py-[72px]">
      <Container>
        <Reveal>
          <div className="mx-auto flex min-h-[310px] max-w-[1450px] flex-col items-center justify-center rounded-[22px] border border-slate-100 bg-white px-6 py-12 text-center shadow-[inset_0_2px_12px_rgba(15,23,42,.16)] sm:min-h-[350px] sm:px-12">
            <p className="font-franklin text-[12px] font-medium uppercase tracking-[0.1em] text-blue-600">Teams</p>
            <h2 className="mt-3 font-franklin text-[26px] font-medium leading-tight text-black sm:text-[32px]">Diversity, Inclusion &amp; Safe Recruitment</h2>
            <p className="mt-6 max-w-[1100px] text-[12px] leading-[1.8] text-neutral-500 sm:text-[14px]">Telth is committed to building a diverse and inclusive team. We do not discriminate on the basis of age, disability, gender, race, religion, sexual<br className="hidden xl:block" /> orientation or any other protected characteristic. We are also committed to safe recruitment practices please be cautious of fraudulent job offers<br className="hidden xl:block" /> purporting to be from Telth.</p>
          </div>
        </Reveal>
      </Container>
    </Section>

    <CtaBand
      title="Interested in Joining Telth?"
      text="Send us a note about your background and how you'd like to contribute to connected healthcare."
      primary={{ label: "Join with us", to: EXTERNAL.zohoRecruit }}
      appearance="technology"
    />
  </>;
}
