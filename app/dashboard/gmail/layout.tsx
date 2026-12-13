"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gmailNavGroups, gmailRouteByLabel } from "./gmail-pages";
import WorkspaceMainSidebar from "../workspace-main-sidebar";

function GmailLogo({ size = 20 }: { size?: number }) { return <svg className="gmail-logo" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5h17v13h-17z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="m4 6.5 8 6 8-6M4 18.5V6.5M20 18.5V6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function activeLabel(pathname: string) { const slug = pathname.split("/").filter(Boolean).pop() ?? ""; return Object.entries(gmailRouteByLabel).find(([, route]) => route === slug)?.[0] ?? "Inbox"; }

function GmailLayoutContent({ children }: { children: React.ReactNode }) {
  const active = activeLabel(usePathname());
  const [mobileOpen, setMobileOpen] = useState(true);
  useEffect(() => { const close = () => setMobileOpen(false); window.addEventListener("axevio:close-channel-sidebar", close); return () => window.removeEventListener("axevio:close-channel-sidebar", close); }, []);
  return <main className="workspace-page has-workspace-main-sidebar"><WorkspaceMainSidebar active="Gmail" /><aside className={`workspace-gmail-sidebar ${mobileOpen ? "is-mobile-open" : ""}`}><div className="workspace-gmail-heading"><GmailLogo size={23} /><strong>Gmail</strong><button className="channel-sidebar-close" type="button" onClick={() => setMobileOpen(false)} aria-label="Close Gmail menu">×</button></div><nav>{gmailNavGroups.map((group) => <div className="workspace-nav-group" key={group.label}><p>{group.label}</p>{group.items.map((label) => { const route = gmailRouteByLabel[label]; return <Link className={`workspace-nav-link ${active === label ? "active" : ""}`} href={route ? `/dashboard/gmail/${route}` : "/dashboard/gmail"} onClick={() => setMobileOpen(false)} aria-current={active === label ? "page" : undefined} key={label}><GmailLogo size={16} /><span>{label}</span></Link>; })}</div>)}</nav></aside><section className="workspace-main is-gmail-open"><header className="workspace-topbar workspace-gmail-route-header"><button className="channel-mobile-menu" type="button" onClick={() => setMobileOpen(true)} aria-label="Open Gmail menu">☰</button><div className="workspace-page-title"><span>Gmail</span><b>/</b><strong>{active}</strong></div></header>{children}</section></main>;
}

export default function GmailLayout({ children }: { children: React.ReactNode }) { return <Suspense fallback={<div className="workspace-page" aria-busy="true" />}><GmailLayoutContent>{children}</GmailLayoutContent></Suspense>; }
