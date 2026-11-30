import { createFileRoute } from "@tanstack/react-router";
import { OrderView } from "@/components/order/OrderView";

export const Route = createFileRoute("/encomendar")({
  component: OrderView,
});
