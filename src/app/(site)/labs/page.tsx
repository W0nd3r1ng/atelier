import { notFound } from "next/navigation";
import { features } from "@/config/features";
import { LabsPreview } from "@/components/sections/LabsPreview";

export default function LabsPage() {
  if (features.labs === "off") notFound();
  return <LabsPreview mode={features.labs} />;
}
