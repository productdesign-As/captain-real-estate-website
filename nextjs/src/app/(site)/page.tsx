import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { CaptainDifference } from "@/components/home/CaptainDifference";
import { Contact } from "@/components/home/Contact";
import { Expertise } from "@/components/home/Expertise";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { HeroLayoutSwitch } from "@/components/home/HeroLayoutSwitch";
import { HomeArrival } from "@/components/home/HomeArrival";
import { PROTOTYPE_TOOLS } from "@/config/prototype";

export const metadata: Metadata = { title: { absolute: "Captain Real Estate · More Than a Brokerage" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <CaptainDifference />
      <Expertise />
      <About />
      <Contact />
      <HomeArrival />
      {PROTOTYPE_TOOLS && <HeroLayoutSwitch />}
    </>
  );
}
