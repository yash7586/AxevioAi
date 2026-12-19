"use client";

import { useParams } from "next/navigation";
import { WhatsAppPage } from "../../dashboard-page";

const pageBySlug: Record<string, string> = {
  account: "Account",
  analytics: "Chat Analytics",
  assignment: "Chat Assignment",
  campaigns: "Campaigns",
  segments: "Segments",
  "contact-lists": "Lists",
  "campaign-reports": "Campaign Reports",
  "basic-automations": "Basic Automations",
  "custom-reply": "Custom Auto Reply",
  workflows: "Workflows",
  "intent-matching": "AI Intent Matching",
  "ai-agent": "WhatsApp AI Agent",
  forms: "WhatsApp Forms",
  lists: "Interactive Lists",
  "commerce-settings": "Commerce Settings",
  catalog: "Catalog",
  "checkout-bot": "Checkout Bot",
  "order-panel": "Order Panel",
};

export default function WhatsAppModulePage() {
  const params = useParams<{ page: string }>();
  return <WhatsAppPage page={pageBySlug[params.page] ?? "Inbox"} />;
}
