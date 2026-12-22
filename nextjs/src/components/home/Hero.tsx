import { MetalOutline } from "@/components/motion/MetalOutline";
import { SectionLink } from "@/components/ui/SectionLink";
import { HeroPhoto } from "./HeroPhoto";

/* data-e sets the order in which the lines rise in (styles/home.css). */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="serif" id="hero-h" data-e="">
            More Than a Brokerage.
          </h1>
          <p className="lead" data-e="3">
            Captain Real Estate is a specialized pre-construction sales and marketing brokerage working with
            builders and developers to bring new residential communities to market.
          </p>
          <p className="sub" data-e="3">
            Combining market knowledge, strategic marketing and sales expertise, we help position projects for
            success from initial planning through to the sale of the final home.
          </p>
          <div className="hero-cta" data-e="4">
            <SectionLink section="projects" className="metal-btn">
              <MetalOutline />
              <span className="mb-label">Explore Our Projects</span>
            </SectionLink>
          </div>
        </div>
        <HeroPhoto
          src="/img/p/town-c.webp"
          alt="Illustrative rendering of modern dark-brick townhomes facing a landscaped walkway at dusk"
        />
      </div>
    </section>
  );
}
