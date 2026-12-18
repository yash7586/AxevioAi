"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import WorkspaceMainSidebar from "../workspace-main-sidebar";
import { WorkspaceIcon } from "../dashboard-page";
import { CrmPage, crmNavGroups, crmRouteByLabel, ZohoLogo } from "./crm-pages";

const crmIconByLabel: Record<string, "crm" | "activities" | "contacts" | "accounts" | "billing" | "templates" | "meetings" | "flows" | "approvals" | "settings" | "reports" | "integrations" | "team" | "catalog"> = { "CRM Dashboard": "crm", Activities: "activities", Notifications: "activities", Leads: "contacts", Contacts: "contacts", Accounts: "accounts", Deals: "billing", Quotes: "templates", "Sales Orders": "billing", Tasks: "activities", Calls: "meetings", Meetings: "meetings", Calendar: "meetings", Workflows: "flows", "Assignment Rules": "flows", "Approval Processes": "approvals", Blueprint: "flows", Functions: "settings", Reports: "reports", Dashboards: "reports", Forecasts: "reports", "Sales Analytics": "reports", "Zoho CRM Accounts": "accounts", "Users & Roles": "team", "Custom Fields": "settings", Integrations: "integrations", "Import / Export": "catalog" };
function activeLabel(pathname: string) { const slug = pathname.split("/").filter(Boolean).pop() ?? ""; return Object.entries(crmRouteByLabel).find(([, route]) => route === slug)?.[0] ?? "CRM Dashboard"; }

function CrmLayoutContent({ children }: { children: React.ReactNode }) {
  const active = activeLabel(usePathname());
  const [mobileOpen, setMobileOpen] = useState(true);
  useEffect(() => { const close = () => setMobileOpen(false); window.addEventListener("axevio:close-channel-sidebar", close); return () => window.removeEventListener("axevio:close-channel-sidebar", close); }, []);
  return <main className="workspace-page has-workspace-main-sidebar"><WorkspaceMainSidebar active="CRM" /><aside className={`workspace-crm-sidebar ${mobileOpen ? "is-mobile-open" : ""}`}><div className="workspace-crm-heading"><ZohoLogo size={24} /><button className="channel-sidebar-close" type="button" onClick={() => setMobileOpen(false)} aria-label="Close CRM menu">×</button></div><nav>{crmNavGroups.map((group) => <div className="workspace-nav-group" key={group.label}><p>{group.label}</p>{group.items.map((label) => { const route = crmRouteByLabel[label]; return <Link className={`workspace-nav-link ${active === label ? "active" : ""}`} href={route ? `/dashboard/crm/${route}` : "/dashboard/crm"} onClick={() => setMobileOpen(false)} aria-current={active === label ? "page" : undefined} key={label}><span className="crm-nav-mark"><WorkspaceIcon name={crmIconByLabel[label]} /></span><span>{label}</span></Link>; })}</div>)}</nav></aside><section className="workspace-main is-crm-open"><header className="workspace-topbar workspace-crm-route-header"><button className="channel-mobile-menu" type="button" onClick={() => setMobileOpen(true)} aria-label="Open CRM menu">☰</button><div className="workspace-page-title"><span>Zoho CRM</span><b>/</b><strong>{active}</strong></div></header>{children}</section></main>;
}

export default function CrmLayout({ children }: { children: React.ReactNode }) { return <Suspense fallback={<div className="workspace-page" aria-busy="true" />}><CrmLayoutContent>{children}</CrmLayoutContent></Suspense>; }
