import type { Metadata } from "next";
import PricingClient from "./pricing-client";

export const metadata: Metadata = {
  title: "Pricing | Axevio AI",
  description: "Plan a WhatsApp, Calendly, Gmail, and Zoho automation around the handoffs your team wants to improve.",
};

export default function PricingPage() {
  return <PricingClient />;
}
