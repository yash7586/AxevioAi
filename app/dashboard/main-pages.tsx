"use client";

import Link from "next/link";
import { useState } from "react";
import { navGroups, WorkspaceIcon, dashboardRouteByLabel } from "./page";

const pageDetails: Record<string, [string, string, string?]> = {
  Home: ["Home", "Your Axevio workspace at a glance.", "Get started"],
  Today: ["Today", "See the work that needs your attention today.", "Create activity"],
  Contacts: ["Contacts", "Manage people and keep every relationship organized.", "New Contact"],
  Companies: ["Companies", "Manage organizations connected to your workspace.", "New Company"],
  Bookings: ["Bookings", "Manage meetings and scheduled customer conversations.", "New Booking"],
  Flows: ["Flows", "Build and manage connected automations across your workspace.", "New Flow"],
  Approvals: ["Approvals", "Review requests waiting for your approval.", undefined],
  Templates: ["Templates", "Create reusable messages and workflow templates.", "New Template"],
  Activity: ["Activity", "Track changes and activity across your workspace.", undefined],
  Analytics: ["Analytics", "Understand performance across your connected channels.", "Create Report"],
  "Run History": ["Run History", "Review previous automation runs and their outcomes.", undefined],
  Integrations: ["Integrations", "Connect the tools your team uses every day.", "Add Integration"],
  "Team & Roles": ["Team & Roles", "Manage teammates, permissions and workspace access.", "Invite Member"],
  Settings: ["Settings", "Configure your Axevio workspace preferences.", undefined],
  Billing: ["Billing", "Manage your plan, invoices and payment details.", "Manage Plan"],
};

function EmptyModule({ title, text, action }: { title: string; text: string; action?: string }) {
  return <><div className="main-module-toolbar"><button className="main-module-filter">All {title}⌄</button><button className="main-module-search">Search {title.toLowerCase()}</button></div><div className="main-module-empty"><div className="main-module-empty-mark">＋</div><h2>No {title.toLowerCase()} yet</h2><p>{text}</p>{action && <button className="main-module-primary">{action}</button>}</div></>;
}

export function MainModulePage({ page }: { page: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [title, subtitle, action] = pageDetails[page] ?? pageDetails.Home;
  return <main className="workspace-page main-module-page"><aside className={`workspace-sidebar ${menuOpen ? "is-open" : ""} ${collapsed ? "is-collapsed" : ""}`}><div className="workspace-brand"><span className="workspace-brand-mark">|</span><span className="workspace-brand-name">Axevio</span><button className="workspace-collapse-button" type="button" onClick={() => { if (window.matchMedia("(max-width:700px)").matches) setMenuOpen(false); else setCollapsed(value => !value); }} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}><svg className="workspace-collapse-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={collapsed ? "M8 7l5 5-5 5M14 7l5 5-5 5" : "M16 7l-5 5 5 5M10 7l-5 5 5 5"} /></svg></button></div><nav>{navGroups.map((group) => <div className="workspace-nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([icon, label]) => <Link className={label === page ? "active" : ""} href={label === "WhatsApp" ? "/dashboard/whatsapp" : label === "Gmail" ? "/dashboard/gmail" : label === "CRM" ? "/dashboard/crm" : `/dashboard/${dashboardRouteByLabel[label] ?? "home"}`} onClick={() => setMenuOpen(false)} key={label}><span><WorkspaceIcon name={icon} /></span>{label}</Link>)}</div>)}</nav><div className="workspace-user-profile"><div className="workspace-profile-image" aria-hidden="true">YR</div><div className="workspace-profile-copy"><strong>Yash Raj</strong><small>demo@axevio.ai</small></div><button className="workspace-logout-button" type="button" onClick={() => window.location.assign("/sign-in")} aria-label="Log out" title="Log out"><svg className="workspace-logout-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M9 12h12" /></svg></button></div></aside><section className={`workspace-main ${collapsed ? "is-sidebar-collapsed" : ""}`}><header className="workspace-topbar"><button className="workspace-menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">☰</button><div className="workspace-page-title"><span>Axevio</span><b>/</b><strong>{title}</strong></div></header><div className="main-module-content"><div className="main-module-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action && <button className="main-module-primary">＋ {action}</button>}</div><EmptyModule title={title} text={`Your ${title.toLowerCase()} data will appear here once you connect the relevant workspace tools.`} action={action} /></div></section></main>;
}
