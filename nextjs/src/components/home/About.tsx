import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { TeamCard } from "@/components/ui/TeamCard";
import { leadership } from "@/content/team";

export function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-h">
      <div className="wrap about">
        <div className="about-copy">
          <Reveal as="span" className="label">
            About Captain &amp; Our Team
          </Reveal>
          <Reveal as="h2" className="serif" id="about-h">
            Built on Experience. Driven by Relationships.
          </Reveal>
          <Reveal as="p">
            Captain Real Estate was built on a deep understanding of the real estate and development industry.
          </Reveal>
          <Reveal as="p">
            With experience spanning engineering, technology, real estate sales and development, our
            leadership team brings together different perspectives and expertise to support builders,
            developers and the communities they create.
          </Reveal>
          <Reveal as="p">
            Our approach is grounded in relationships, market knowledge and a commitment to bringing new
            residential projects to market.
          </Reveal>
        </div>
        <div className="team">
          {leadership.map((member) => (
            <TeamCard key={member.slug} member={member} />
          ))}
        </div>
        <div className="about-more">
          <Link className="btn btn--secondary" href="/team">
            Meet the Full Team
          </Link>
        </div>
      </div>
    </section>
  );
}
