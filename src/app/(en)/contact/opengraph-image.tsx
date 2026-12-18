import { ogSize, ogType } from "@/views/og";
import { siteCard, siteCardAlt } from "@/views/og-images";

export const size = ogSize;
export const contentType = ogType;
export const alt = siteCardAlt("en");

export default function Image() {
  return siteCard("en");
}
