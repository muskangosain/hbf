import { Hero } from "@/components/sections/hero";
import { TaglineBand } from "@/components/sections/tagline-band";
import { FounderBlogs } from "@/components/sections/founder-blogs";
import { TrendingQueries } from "@/components/sections/trending-queries";
import { WhatsappCommunity } from "@/components/sections/whatsapp-community";

export default function Home() {
  return (
    <>
      <Hero />
      <TaglineBand />
      <TrendingQueries />
      <FounderBlogs />
      <WhatsappCommunity />
    </>
  );
}
