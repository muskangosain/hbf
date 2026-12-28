import { Hero } from "@/components/sections/hero";
import { TaglineBand } from "@/components/sections/tagline-band";
import { ContactSection } from "@/components/sections/contact-section";
import { FounderBlogs } from "@/components/sections/founder-blogs";
import { GallerySection } from "@/components/sections/gallery-section";
import { TrendingQueries } from "@/components/sections/trending-queries";

export default function Home() {
  return (
    <>
      <Hero />
      <TaglineBand />
      <TrendingQueries />
      <FounderBlogs />
      {/* WhatsApp community band: hidden until the founder starts the community.
          Set WHATSAPP_COMMUNITY_URL in src/lib/site.ts and put <WhatsappCommunity /> back here. */}
      <GallerySection />
      <ContactSection />
    </>
  );
}
