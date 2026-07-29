import { createFileRoute } from "@tanstack/react-router";
import { ProcurementApp } from "@/components/procurement/app-shell";

export const Route = createFileRoute("/dashboard")({
  component: ProcurementApp,
});
