import type { Metadata } from "next";
import { MetalOutline } from "@/components/motion/MetalOutline";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionLink } from "@/components/ui/SectionLink";
import { TeamCard } from "@/components/ui/TeamCard";
import { leadership, placeholderTeam } from "@/content/team";

export const metadata: Metadata = {
  title: "About Captain & Our Team",
  description:
    "Captain Real Estate Group is a pre-construction sales and marketing brokerage based in Brampton, Ontario. Meet the leadership and the team.",
};

export default function TeamPage() {
  return (
    <>
      <Breadcrumb current="About Captain & Our Team" />
      <section className="sec about-hero" aria-labelledby="ab-h">
        <div className="wrap p-split">
          <Reveal className="sec-head-title">
            <span className="label">About Captain</span>
            <h1 className="serif" id="ab-h">
              Built on Experience. Driven by Relationships.
            </h1>
          </Reveal>
          <Reveal className="p-copy">
            <p>
              Captain Real Estate Group is a pre-construction sales and marketing brokerage based in Brampton,
              Ontario. We work alongside builders and developers to bring new residential communities to
              market, from the first pricing study to the final release.
            </p>
            <p>
              Our leadership brings together engineering, technology, real estate sales and development. That
              mix shapes how we work: careful planning, clear reporting and a sales process buyers and brokers
              can trust.
            </p>
            <p>
              Behind every launch is a team that knows the product, the market and the people buying into it.
              Here is who you will meet.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec" aria-labelledby="lead-h">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="label">Leadership</span>
            <h2 className="serif" id="lead-h">
              The People Who Lead Captain
            </h2>
          </Reveal>
          <div className="team team--4">
            {leadership.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="team-h">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="label">Our Team</span>
            <h2 className="serif" id="team-h">
              Sales, Marketing and Client Care
            </h2>
          </Reveal>
          {/* PLACEHOLDER: invented people. Replace before launch (content/team.ts). */}
          <div className="team team--4">
            {placeholderTeam.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="cta-h">
        <div className="wrap">
          <Reveal className="panel team-cta">
            <div>
              <span className="label">Work With Us</span>
              <h2 className="serif" id="cta-h">
                Have a Project in Mind?
              </h2>
              <p>Tell us about your development and the team will be in touch.</p>
            </div>
            <SectionLink section="contact" className="metal-btn metal-btn--lg">
              <MetalOutline />
              <span className="mb-label">Work With Captain</span>
            </SectionLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
