"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WorkspaceIcon, whatsappNavGroups } from "../dashboard-page";
import WorkspaceMainSidebar from "../workspace-main-sidebar";

const routeByLabel: Record<string, string> = { "Axevio AI": "account", Inbox: "", "Chat Analytics": "analytics", "Chat Assignment": "assignment", Campaigns: "campaigns", Segments: "segments", Lists: "contact-lists", "Campaign Reports": "campaign-reports", "Basic Automations": "basic-automations", "Custom Auto Reply": "custom-reply", Workflows: "workflows", "AI Intent Matching": "intent-matching", "WhatsApp AI Agent": "ai-agent", "WhatsApp Forms": "forms", "Interactive Lists": "lists", "Commerce Settings": "commerce-settings", Catalog: "catalog", "Checkout Bot": "checkout-bot", "Order Panel": "order-panel" };
function activeLabel(pathname: string) { const slug = pathname.split("/").filter(Boolean).pop() ?? ""; return Object.entries(routeByLabel).find(([, value]) => value === slug)?.[0] ?? "Inbox"; }

function WhatsAppLayoutContent({ children }: { children: React.ReactNode }) {
  const active = activeLabel(usePathname());
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { const close = () => setMobileOpen(false); window.addEventListener("axevio:close-channel-sidebar", close); return () => window.removeEventListener("axevio:close-channel-sidebar", close); }, []);
  return <main className="workspace-page has-workspace-main-sidebar"><WorkspaceMainSidebar active="WhatsApp" /><aside className={`workspace-whatsapp-sidebar ${mobileOpen ? "is-mobile-open" : ""}`}><div className="workspace-whatsapp-heading"><span className="workspace-whatsapp-heading-mark"><WorkspaceIcon name="whatsapp" /></span><strong>WhatsApp</strong><button className="channel-sidebar-close" type="button" onClick={() => setMobileOpen(false)} aria-label="Close WhatsApp menu">×</button></div><nav><div className="workspace-whatsapp-account"><Link className={`workspace-whatsapp-account-link ${active === "Axevio AI" ? "active" : ""}`} aria-current={active === "Axevio AI" ? "page" : undefined} href="/dashboard/whatsapp/account" onClick={() => setMobileOpen(false)}><span className="workspace-whatsapp-account-mark"><WorkspaceIcon name="accounts" /></span><span><strong>Axevio AI</strong><small>Business account</small></span><b>⌄</b></Link></div>{whatsappNavGroups.map((group) => <div className="workspace-nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([icon, label]) => { const slug = routeByLabel[label]; return <Link className={`workspace-nav-link ${active === label ? "active" : ""}`} aria-current={active === label ? "page" : undefined} href={slug ? `/dashboard/whatsapp/${slug}` : "/dashboard/whatsapp"} onClick={() => setMobileOpen(false)} key={label}><span><WorkspaceIcon name={icon} /></span>{label}</Link>; })}</div>)}</nav></aside><section className="workspace-main is-whatsapp-open"><header className="workspace-topbar workspace-whatsapp-route-header"><button className="channel-mobile-menu" type="button" onClick={() => setMobileOpen(true)} aria-label="Open WhatsApp menu">☰</button><div className="workspace-page-title"><span>WhatsApp</span><b>/</b><strong>{active}</strong></div></header>{children}</section></main>;
}

export default function WhatsAppLayout({ children }: { children: React.ReactNode }) { return <Suspense fallback={<div className="workspace-page" aria-busy="true" />}><WhatsAppLayoutContent>{children}</WhatsAppLayoutContent></Suspense>; }
