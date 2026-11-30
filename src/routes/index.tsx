import { createFileRoute } from "@tanstack/react-router";
import { HomeView } from "@/components/home/HomeView";

export const Route = createFileRoute("/")({
  component: HomeView,
});
