"use client";

import Image from "next/image";
import { useState } from "react";
import { GALLERY_IMAGES, GALLERY_VIDEOS } from "@/lib/site";
import { ImageIcon, PlayIcon, VideoIcon } from "./icons";

type Tab = "images" | "videos";

const PLACEHOLDER_TINTS = [
  "from-forest-300 to-forest-600",
  "from-marigold-200 to-saffron-500",
  "from-lotus-200 to-lotus-500",
  "from-peacock-300 to-peacock-600",
  "from-earth-300 to-earth-600",
  "from-forest-100 to-peacock-500",
  "from-saffron-300 to-lotus-500",
  "from-cream-300 to-marigold-400",
];

export function Gallery({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [tab, setTab] = useState<Tab>("images");

  return (
    <div>
      <div role="tablist" aria-label="Gallery" className="flex gap-2">
        <TabButton tone={tone} active={tab === "images"} onClick={() => setTab("images")} icon={<ImageIcon className="size-4" />}>
          Images
        </TabButton>
        <TabButton tone={tone} active={tab === "videos"} onClick={() => setTab("videos")} icon={<VideoIcon className="size-4" />}>
          Videos
        </TabButton>
      </div>

      <div role="tabpanel" className="mt-8">
        {tab === "images" ? <ImagesGrid /> : <VideosGrid />}
      </div>
    </div>
  );
}

function TabButton({
  tone,
  active,
  onClick,
  icon,
  children,
}: {
  tone: "light" | "dark";
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        tone === "dark"
          ? active
            ? "bg-marigold-400 text-ink-900 shadow-soft"
            : "border border-cream-50/25 bg-cream-50/5 text-cream-100 hover:bg-cream-50/15"
          : active
            ? "bg-forest-700 text-cream-50 shadow-soft"
            : "border border-cream-300 bg-cream-50 text-forest-800 hover:bg-forest-50"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

/**
 * Two columns on small screens, four on large. The first image leads as a
 * wide tile spanning two columns, so seven images fill the grid exactly.
 */
const GRID = "grid grid-cols-2 gap-4 lg:grid-cols-4";

function ImagesGrid() {
  if (GALLERY_IMAGES.length === 0) {
    return (
      <div className={GRID}>
        {PLACEHOLDER_TINTS.map((tint, i) => (
          <div
            key={tint}
            className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-linear-to-br ${tint}`}
          >
            <ImageIcon className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-cream-50/60" />
            <span className="absolute bottom-2 left-3 text-xs font-medium text-cream-50/80">
              Image {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={GRID}>
      {GALLERY_IMAGES.map((img, i) => {
        const lead = i === 0;
        return (
          <figure
            key={img.src}
            className={`relative overflow-hidden rounded-xl bg-forest-800 ring-1 ring-marigold-300/20 ${
              lead ? "col-span-2 aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={lead ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              style={{ objectPosition: img.position }}
              className="object-cover transition duration-700 hover:scale-110"
            />
          </figure>
        );
      })}
    </div>
  );
}

function VideosGrid() {
  if (GALLERY_VIDEOS.length === 0) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="relative aspect-video overflow-hidden rounded-xl bg-linear-to-br from-forest-800 to-forest-900"
          >
            <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-marigold-400/90 text-forest-900">
              <PlayIcon className="size-7" />
            </span>
            <span className="absolute bottom-2 left-3 text-xs font-medium text-cream-50/80">
              Video {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {GALLERY_VIDEOS.map((video) => (
        <figure key={video.src} className="overflow-hidden rounded-xl bg-forest-900 shadow-soft">
          {/* preload="none" keeps the page light: only the poster loads until play is pressed. */}
          <video
            controls
            playsInline
            preload="none"
            poster={video.poster}
            className="aspect-video w-full bg-forest-900"
          >
            <source src={video.src} type="video/mp4" />
          </video>
          <figcaption className="px-4 py-3 text-sm text-cream-200">{video.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
