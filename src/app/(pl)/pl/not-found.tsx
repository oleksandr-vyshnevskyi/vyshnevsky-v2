import { LostView, lostMetadata } from "@/views/lost";

export const metadata = lostMetadata("pl");

export default function NotFound() {
  return <LostView locale="pl" />;
}
