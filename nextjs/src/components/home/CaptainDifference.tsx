import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { DifferenceStage, type Pillar } from "./DifferenceStage";

const pillars: Pillar[] = [
  {
    title: "Builder Relationships",
    text: "Established relationships and an understanding of the building industry help Captain Real Estate work effectively alongside developers and their teams.",
    image: "/img/difference/builders.webp",
    alt: "A sunlit builder's site office with hard hats, gloves and drawings on the table, and townhouses in wood framing and blue house wrap outside the window",
  },
  {
    title: "Market Knowledge",
    text: "An understanding of buyer demand, product positioning and market conditions informs the sales and marketing approach.",
    image: "/img/difference/market.webp",
    alt: "A thriving new suburban community seen from a grassy hill: brick townhouses and homes, a mid-rise building, a pond and a park, with a city skyline beyond",
  },
  {
    title: "Sales & Marketing Expertise",
    text: "From project launch and pricing strategy to sales execution and broker engagement, Captain understands the process of bringing new homes to market.",
    image: "/img/difference/sales-centre.webp",
    alt: "A sales representative showing two visitors a scale model of a new community in a sales centre",
  },
  {
    title: "A Connected Approach",
    text: "Sales, marketing, research and related real estate capabilities work together to support the broader objectives of each development.",
    image: "/img/difference/connected.webp",
    alt: "A sunlit meeting table with a site plan, photos of townhouses, brick and stone samples, a binder and a white massing model laid out together",
  },
];

export function CaptainDifference() {
  return (
    <section className="sec" id="difference" aria-labelledby="difference-h">
      <div className="wrap">
        <DifferenceStage pillars={pillars}>
          <SectionHead
            id="difference-h"
            label="The Captain Difference"
            title="More Experience. More Perspective. More Possibility."
          >
            <Reveal as="p">
              Successful developments require more than a sales team. They require an understanding of the
              market, the product, the buyer and the many decisions that influence a project&apos;s success.
            </Reveal>
            <Reveal as="p">
              Captain Real Estate brings these perspectives together, working closely with builders and
              developers to position, market and sell residential communities.
            </Reveal>
          </SectionHead>
        </DifferenceStage>
      </div>
    </section>
  );
}
