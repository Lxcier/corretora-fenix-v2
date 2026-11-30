import { createFileRoute } from "@tanstack/react-router";
import { ConfirmView } from "@/components/confirm/ConfirmView";

export const Route = createFileRoute("/confirmacao")({
  component: ConfirmView,
});
