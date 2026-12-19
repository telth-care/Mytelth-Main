import { BarChart3, Bot, Globe2, Leaf, Link2, LockKeyhole } from "lucide-react";
import PageHero from "../components/PageHero";
import { Btn, Container, Eyebrow, Reveal, Section, SectionTitle, Split } from "../components/ui";
import { ROUTES } from "../lib/links";

const PATH = [
  "Identify research question with clinical relevance",
  "Ethics review and governance approval",
  "Study design with independent methodology review",
  "Data collection with full consent frameworks",
  "Analysis and peer review",
  "Publication and transparent reporting",
  "Clinical translation where evidence supports it",
];

const THEMES = [
  { icon: Link2, title: "Connected Care Systems", text: "Research into the design and effectiveness of integrated, multi-provider care systems for diverse populations." },
  { icon: Bot, title: "Responsible AI in Healthcare", text: "Investigation of appropriate, safe and accountable applications of AI in clinical and care management contexts." },
  { icon: Globe2, title: "Global Health Equity", text: "Research addressing how connected healthcare technology may reduce rather than amplify inequalities in access to care." },
  { icon: BarChart3, title: "Outcomes Measurement", text: "Developing rigorous methodologies for measuring the real-world impact of digital health interventions on patient outcomes." },
  { icon: LockKeyhole, title: "Data Governance", text: "Research into consent models, data rights and governance frameworks appropriate for multi-stakeholder health ecosystems." },
  { icon: Leaf, title: "Prevention & Healthy Ageing", text: "Investigation of technology-enabled preventive care approaches for population-level health improvement." },
];

export default function OurRD() {
  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title={<>Evidence First. Responsible Progress. Real<br className="hidden lg:block" /> world Relevance</>}
        text="Telth's research and innovation programme is designed to ground our platform in evidence, advance responsible healthcare technology, and contribute to the global body of knowledge on connected, human-centered care."
        titleClassName="!font-serif !font-medium !leading-[1.18] !text-[30px] sm:!text-[36px] lg:!text-[40px]"
        contentClassName="max-w-[850px]"
      />

      <Section className="py-16 sm:py-20 lg:py-20">
        <Container>
          <Split
            center={false}
            left={
              <div className="space-y-4 lg:max-w-[510px]">
                <Eyebrow>Our Approach</Eyebrow>
                <Reveal delay={100}>
                  <p className="text-[14px] leading-[1.9] text-[#30343b]">Telth's research is honest, ethical, and focused on real-life results. We don't do research to prove what we already believe. Instead, we want to find out what works, who it helps, and when it works best.</p>
                </Reveal>
                <Reveal delay={180}>
                  <p className="text-[14px] leading-[1.9] text-[#30343b]">Research findings including findings that challenge our assumptions are published and made available for independent peer review.</p>
                </Reveal>
              </div>
            }
            right={
              <div className="lg:pl-5">
                <Eyebrow>Development Pathway</Eyebrow>
                <ol className="mt-5 space-y-3">
                  {PATH.map((item, i) => (
                    <Reveal as="li" key={item} delay={i * 55} dir="right" className="flex items-center gap-3">
                      <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gradient-to-br from-[#2780ed] to-[#13b99a] text-[10px] font-bold text-white">{i + 1}</span>
                      <span className="text-[12px] leading-[1.5] text-[#30343b]">{item}</span>
                    </Reveal>
                  ))}
                </ol>
              </div>
            }
          />
        </Container>
      </Section>

      <Section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionTitle center eyebrow="Research Themes" title="Areas of Research Focus" className="[&_h2]:font-serif [&_h2]:text-[28px] [&_h2]:font-medium" />
          <div className="mx-auto mt-9 grid max-w-[1040px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {THEMES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 80} className="h-full">
                <article className="rd-theme-card group relative flex min-h-[178px] h-full flex-col overflow-hidden rounded-[15px] px-5 py-5 text-white transition-transform duration-300 hover:-translate-y-1">
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-[9px] bg-white/20 text-white"><Icon className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3 className="relative z-10 mt-4 font-serif text-[15px] font-semibold leading-snug text-white">{title}</h3>
                  <p className="relative z-10 mt-1.5 text-[11px] leading-[1.55] text-white/95">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-7 sm:py-10 lg:py-12">
        <Container>
          <div className="rounded-[24px] border border-[#e7e7e7] bg-white px-6 py-12 shadow-[0_0_14px_rgba(0,0,0,.14)] sm:px-12 sm:py-14">
            <Reveal>
              <div className="mx-auto max-w-[760px] text-center">
                <Eyebrow center>Participation &amp; Transparency</Eyebrow>
                <h2 className="mt-2 font-serif text-[26px] font-medium sm:text-[30px]">Open to Collaborate</h2>
                <p className="mt-5 text-[13px] leading-[1.7] text-[#7c7c7c]">We welcome research partnerships with academic institutions, clinical organisations and independent researchers who share our commitment to evidence-grounded, ethical healthcare innovation. Research participation is always voluntary, consent-based and subject to independent ethics oversight.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Container className="py-8 sm:py-12">
        <Reveal>
          <div className="rd-collaboration-cta relative overflow-hidden rounded-[24px] px-5 py-12 text-center sm:px-10 sm:py-14">
            <span aria-hidden="true" className="absolute -left-6 -top-8 h-16 w-16 rounded-full border border-white/30" />
            <span aria-hidden="true" className="absolute -bottom-8 -right-5 h-20 w-20 rounded-full border border-white/30" />
            <h2 className="relative font-serif text-[25px] font-semibold text-[#12365e] sm:text-[30px]">Propose a Research Collaboration</h2>
            <p className="relative mt-3 text-[15px] text-[#173d67]">Interested in contributing to responsible healthcare innovation with Telth?</p>
            <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Btn to={ROUTES.enquiry} className="min-h-[46px] rounded-[10px] px-7 text-[13px]">Propose a Research Collaboration</Btn>
              <Btn to={ROUTES.thos} variant="white" className="min-h-[46px] rounded-[10px] px-7 text-[13px] text-brand">Explore THOS</Btn>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
