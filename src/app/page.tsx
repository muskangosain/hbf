import { Hero } from "@/components/sections/hero";
import { TaglineBand } from "@/components/sections/tagline-band";
import { ContactSection } from "@/components/sections/contact-section";
import { FounderBlogs } from "@/components/sections/founder-blogs";
import { GallerySection } from "@/components/sections/gallery-section";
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
      <GallerySection />
      <ContactSection />
    </>
  );
}
