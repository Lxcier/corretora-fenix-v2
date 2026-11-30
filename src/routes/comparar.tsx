import { createFileRoute } from "@tanstack/react-router";
import { CompareView } from "@/components/compare/CompareView";

export const Route = createFileRoute("/comparar")({
  component: CompareView,
});
