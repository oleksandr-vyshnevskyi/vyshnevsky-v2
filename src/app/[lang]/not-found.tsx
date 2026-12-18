import { LostPage } from "@/components/LostPage";
import { en } from "@/content/en";
import { pl } from "@/content/pl";

export default function NotFound() {
  return <LostPage text={{ en: en.lost, pl: pl.lost }} />;
}
