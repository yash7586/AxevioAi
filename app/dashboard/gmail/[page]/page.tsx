"use client";

import { useParams } from "next/navigation";
import { GmailPage, gmailRouteByLabel } from "../gmail-pages";

export default function GmailModulePage() {
  const params = useParams<{ page: string }>();
  const page = Object.entries(gmailRouteByLabel).find(([, route]) => route === params.page)?.[0] ?? "Inbox";
  return <GmailPage page={page} />;
}
