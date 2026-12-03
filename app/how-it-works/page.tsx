import type { Metadata } from "next";
import HowItWorksStory from "./story";

export const metadata: Metadata = {
  title: "How It Works | Axevio AI Automations",
  description: "Explore practical guides to WhatsApp, Calendly, Gmail, and Zoho automation, and see how each customer handoff can work.",
};

export default function HowItWorksPage() {
  return <HowItWorksStory />;
}
