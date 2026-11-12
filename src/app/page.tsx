import { Hero } from "@/components/sections/hero";
import { TaglineBand } from "@/components/sections/tagline-band";
import { TrendingQueries } from "@/components/sections/trending-queries";

export default function Home() {
  return (
    <>
      <Hero />
      <TaglineBand />
      <TrendingQueries />
    </>
  );
}
