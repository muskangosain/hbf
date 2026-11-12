import type { Metadata } from "next";
import { ComingSoon, PageHeader } from "@/components/page-header";
import { NAV_ITEMS } from "@/lib/nav";

const item = NAV_ITEMS.find((i) => i.href === "/festivals")!;

export const metadata: Metadata = { title: item.title, description: item.blurb };

export default function FestivalsPage() {
  return (
    <>
      <PageHeader hindi={item.hindi} title={item.title} intro={item.blurb} />
      <ComingSoon what={item.title} />
    </>
  );
}
