import type { Metadata } from "next";
import { ComingSoon, PageHeader } from "@/components/page-header";
import { NAV_ITEMS } from "@/lib/nav";
import { PAGE_BANNERS } from "@/lib/site";

const item = NAV_ITEMS.find((i) => i.href === "/temple")!;

export const metadata: Metadata = { title: item.title, description: item.blurb };

export default function TemplePage() {
  return (
    <>
      <PageHeader image={PAGE_BANNERS["/temple"]} hindi={item.hindi} title={item.title} intro={item.blurb} />
      <ComingSoon what={item.title} />
    </>
  );
}
