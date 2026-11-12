import { SITE } from "@/lib/site";
import { Year } from "./year";

/** Section 8: copyright bar at the very bottom of every page. */
export function CopyrightBar() {
  return (
    <div className="border-t border-forest-800 bg-forest-900">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-cream-300/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © <Year /> {SITE.name}. All rights reserved.
        </p>
        <p className="flex items-center gap-3">
          <span>Made with devotion in Vrindavan</span>
          <span aria-hidden className="size-1 rounded-full bg-marigold-400/70" />
          <span className="devanagari text-base text-marigold-300/80">राधे राधे</span>
        </p>
      </div>
    </div>
  );
}
