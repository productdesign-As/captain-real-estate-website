import { Reveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";

const services = [
  {
    title: "Pre-Construction Sales",
    text: "Comprehensive sales services for new residential developments, including project sales strategy, sales management and buyer engagement.",
    image: "/img/expertise/01-presales.webp",
    alt: "A busy new-home sales centre during an open house: visitors and a sales consultant move around a white architectural model of a townhouse community in afternoon sun",
  },
  {
    title: "Strategic Marketing",
    text: "Project positioning, marketing strategy, advertising direction and promotional campaigns designed to reach the right audiences.",
    image: "/img/expertise/02-marketing.webp",
    alt: "Brochure proofs and photo prints of brick townhouses laid out on a sunlit oak table with colour swatches, tape and a coffee",
  },
  {
    title: "Market Research",
    text: "Market intelligence, competitive analysis and buyer insights to support product positioning and development decisions.",
    image: "/img/expertise/03-research.webp",
    alt: "A sunny office desk with a colour-coded subdivision site plan, printed charts, a laptop dashboard and a highlighter, with a city view beyond",
  },
  {
    title: "Broker Relations",
    text: "Established relationships and engagement with the real estate brokerage community to support project exposure and sales opportunities.",
    image: "/img/expertise/04-brokers.webp",
    alt: "A broker preview event in a sunlit sales centre: agents mingle around an architectural model beyond a counter set with coffee, pastries and navy information folders",
  },
  {
    title: "Land Acquisition",
    text: "Support with identifying, evaluating and pursuing residential development land opportunities.",
    image: "/img/expertise/05-land-acq.webp",
    alt: "A survey stake with an orange ribbon in a sunlit green field, with new homes and cranes on the horizon",
  },
  {
    title: "Land Sales & Disposition",
    text: "Connecting landowners, builders and developers with opportunities to acquire or sell development properties.",
    image: "/img/expertise/06-land-sales.webp",
    alt: "A newly paved road and curb beside a graded lot with young street trees, and new brick homes under construction beyond",
  },
];

/** Six services. Each shows a large number at rest; on hover its photo takes the number's place. Touch screens show the photos. */
export function Expertise() {
  return (
    <section className="sec" id="expertise" aria-labelledby="expertise-h">
      <div className="wrap">
        <SectionHead id="expertise-h" label="Our Expertise" title="Expertise Across the Development Journey.">
          <Reveal as="p">
            Captain Real Estate&apos;s experience extends beyond the traditional sales function.
          </Reveal>
          <Reveal as="p">
            Through specialized capabilities in sales, marketing, market research and land acquisition, we
            offer builders and developers a connected approach to advancing residential real estate
            opportunities.
          </Reveal>
        </SectionHead>
        <div className="svc-grid">
          {services.map((service, index) => (
            <Reveal as="article" className="svc" key={service.title}>
              <div className="svc-media">
                <span className="svc-n" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Photo
                  src={service.image}
                  width={1400}
                  height={933}
                  sizes="(max-width:599px) 92vw, (max-width:1023px) 46vw, 420px"
                  alt={service.alt}
                />
              </div>
              <div className="svc-body">
                <h3 className="serif">{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
