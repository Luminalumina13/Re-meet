"use client";

import { useCallback, useSyncExternalStore } from "react";
import { FESTIVE_KEY, isNewYearSeason } from "@/lib/festive";
import { readPref, writePref } from "@/lib/prefs";

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};
const applied = () => document.documentElement.getAttribute("data-festive") === "ny";

/**
 * The decorations' state as the inline script applied it (data-festive on <html>), and a toggle.
 * `available` is true in season or when a preview link turned them on, so the switch is shown only then.
 */
export function useFestive() {
  const on = useSyncExternalStore(subscribe, applied, () => false);
  const available = useSyncExternalStore(
    subscribe,
    () => isNewYearSeason(new Date()) || readPref(FESTIVE_KEY) === "on",
    () => false,
  );
  const toggle = useCallback(() => {
    const next = !applied();
    if (next) document.documentElement.setAttribute("data-festive", "ny");
    else document.documentElement.removeAttribute("data-festive");
    writePref(FESTIVE_KEY, next ? "on" : "off");
    for (const l of listeners) l();
  }, []);
  return { on, available, toggle };
}
