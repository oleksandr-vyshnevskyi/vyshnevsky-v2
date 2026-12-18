import { notFound } from "next/navigation";
import { lostMetadata } from "@/views/lost";

export const metadata = lostMetadata("pl");

export default function Page() {
  notFound();
}
