"use client";

import { useSyncExternalStore } from "react";

const SERVER_YEAR = 2026;
const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => SERVER_YEAR;

/**
 * Current year. Prerenders with a fixed value so the build stays
 * deterministic, then reads the real year on the client.
 */
export function Year() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return <>{year}</>;
}

/** Whole years elapsed since `from`, with the same fixed prerender value as `Year`. */
export function YearsSince({ from }: { from: number }) {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return <>{year - from}</>;
}
