import { en } from "./en";
import { nl } from "./nl";
import type { Locale } from "@/lib/i18n";

const dicts = { nl, en };
export function getDict(locale: Locale) {
  return dicts[locale];
}
export type { Dict } from "./en";
