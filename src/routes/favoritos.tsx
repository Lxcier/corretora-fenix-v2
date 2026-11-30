import { createFileRoute } from "@tanstack/react-router";
import { SavedView } from "@/components/saved/SavedView";

export const Route = createFileRoute("/favoritos")({
  component: SavedView,
});
