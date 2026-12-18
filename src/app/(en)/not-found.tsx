import { LostView, lostMetadata } from "@/views/lost";

export const metadata = lostMetadata("en");

export default function NotFound() {
  return <LostView locale="en" />;
}
