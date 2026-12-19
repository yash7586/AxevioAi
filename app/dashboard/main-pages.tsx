"use client";

import Link from "next/link";
import { useState } from "react";
import { navGroups, WorkspaceIcon, dashboardRouteByLabel, ContactDirectory } from "./dashboard-page";

const pageDetails: Record<string, [string, string, string?]> = {
  Dashboard: ["Dashboard", "Your Axevio workspace at a glance.", undefined],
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
  return <>{title !== "Dashboard" && <div className="main-module-toolbar"><button className="main-module-filter">All {title}⌄</button><button className="main-module-search">Search {title.toLowerCase()}</button></div>}<div className="main-module-empty"><div className="main-module-empty-mark">＋</div><h2>No {title.toLowerCase()} yet</h2><p>{text}</p>{action && <button className="main-module-primary">{action}</button>}</div></>;
}

const agentActivities = [
  ["WhatsApp", "Sent a follow-up to Acme team", "2 min ago", "is-complete"],
  ["Calendly", "Booked a product walkthrough with Neha", "18 min ago", "is-booking"],
  ["Gmail", "Replied to 4 qualified leads", "34 min ago", "is-email"],
  ["CRM", "Updated 12 contacts and assigned 3 leads", "1 hr ago", "is-crm"],
] as const;

function AgentCommandCenter() {
  return <div className="agent-command-center">
    <div className="dashboard-welcome-header"><div><span className="dashboard-welcome-kicker">TUESDAY · 15 DECEMBER</span><h1>Good evening, Yash</h1><p>Here’s what your agent handled today.</p></div><div className="dashboard-header-actions"><span className="dashboard-sync-status"><i /> Synced 3 min ago</span><button type="button">Today⌄</button></div></div>
    <div className="agent-summary-grid">
      <div className="agent-summary-card agent-summary-primary"><span className="agent-card-label">Messages sent</span><strong>1,248</strong><small><b>+18%</b> vs yesterday</small><span className="dashboard-mini-trend"><i style={{ height: "35%" }} /><i style={{ height: "52%" }} /><i style={{ height: "44%" }} /><i style={{ height: "72%" }} /><i style={{ height: "64%" }} /><i style={{ height: "88%" }} /></span></div>
      <div className="agent-summary-card"><span className="agent-card-label">Read rate</span><strong>67%</strong><small>842 messages read</small><span className="dashboard-summary-status">Healthy engagement</span></div>
      <div className="agent-summary-card"><span className="agent-card-label">Replies received</span><strong>87</strong><small><b>+12.4%</b> this week</small><span className="dashboard-summary-status">Across WhatsApp + Gmail</span></div>
      <div className="agent-summary-card"><span className="agent-card-label">Meetings booked</span><strong>6</strong><small>2 happening today</small><span className="dashboard-summary-status">Calendly connected</span></div>
    </div>

    <section className="dashboard-attention-card"><div className="dashboard-attention-heading"><div><span className="agent-eyebrow">NEEDS YOUR ATTENTION</span><h2>4 actions are waiting</h2></div><span className="dashboard-attention-mark">!</span></div><div className="dashboard-attention-list"><div><span className="dashboard-attention-icon is-whatsapp" style={{ width: 40, height: 40, minWidth: 40, overflow: "hidden" }}><img src="/brand-icons/whatsapp.svg" alt="WhatsApp logo" style={{ width: 20, height: 20, maxWidth: 20, maxHeight: 20, objectFit: "contain" }} /></span><p><strong>4 customers are waiting for a reply</strong><small>WhatsApp · Oldest waiting 22h</small></p><b>Review ↗</b></div><div><span className="dashboard-attention-icon is-gmail" style={{ width: 40, height: 40, minWidth: 40, overflow: "hidden" }}><img src="/brand-icons/gmail.svg" alt="Gmail logo" style={{ width: 20, height: 20, maxWidth: 20, maxHeight: 20, objectFit: "contain" }} /></span><p><strong>1 Gmail draft is ready for review</strong><small>Pricing follow-up · Prepared by agent</small></p><b>Review ↗</b></div><div><span className="dashboard-attention-icon is-crm" style={{ width: 40, height: 40, minWidth: 40, overflow: "hidden" }}><img src="/brand-icons/zoho.svg" alt="Zoho CRM logo" style={{ width: 27, height: 15, maxWidth: 27, maxHeight: 15, objectFit: "contain" }} /></span><p><strong>2 CRM leads need an owner</strong><small>New leads · Added today</small></p><b>Assign ↗</b></div></div><button className="dashboard-today-link" type="button">View today’s work <span>↗</span></button></section>

    <div className="dashboard-today-strip"><span className="agent-eyebrow">TODAY AT A GLANCE</span><strong>4 tasks need attention</strong><span>·</span><strong>2 meetings today</strong><span>·</span><strong>12 follow-ups completed</strong><button type="button">Open Today ↗</button></div>

    <div className="agent-command-grid">
      <section className="agent-panel agent-activity-panel">
        <div className="agent-panel-heading"><div><span className="agent-eyebrow">LIVE FEED</span><h2>What your agent is doing</h2></div><span className="agent-live-pill"><i /> Live</span></div>
        <div className="agent-activity-list">{agentActivities.map(([channel, activity, time, tone]) => <div className="agent-activity-item" key={activity}><span className={`agent-activity-icon ${tone}`} style={{ width: 30, height: 30, minWidth: 30, overflow: "hidden", background: "#fff", border: "1px solid #dededc" }}><img src={`/brand-icons/${channel === "WhatsApp" ? "whatsapp" : channel === "Calendly" ? "calendly" : channel === "Gmail" ? "gmail" : "zoho"}.svg`} alt={`${channel} logo`} style={{ width: channel === "CRM" ? 23 : 17, height: channel === "CRM" ? 13 : 17, maxWidth: channel === "CRM" ? 23 : 17, maxHeight: channel === "CRM" ? 13 : 17, objectFit: "contain" }} /></span><div><strong>{activity}</strong><small>{channel} <b>·</b> {time}</small></div><span className="agent-activity-check">✓</span></div>)}</div><button className="agent-text-action">View full activity <span>↗</span></button>
      </section>

      <section className="agent-panel whatsapp-performance-panel">
        <div className="agent-panel-heading"><div><span className="agent-eyebrow">WHATSAPP PERFORMANCE</span><h2>Message engagement</h2></div><button className="agent-period-button">Last 7 days⌄</button></div>
        <div className="whatsapp-funnel"><div className="whatsapp-funnel-row"><span><i className="funnel-swatch funnel-sent" />Sent</span><b>1,248</b><div className="funnel-track"><i style={{ width: "100%" }} /></div></div><div className="whatsapp-funnel-row"><span><i className="funnel-swatch funnel-delivered" />Delivered</span><b>1,196 <small>96%</small></b><div className="funnel-track"><i style={{ width: "96%" }} /></div></div><div className="whatsapp-funnel-row"><span><i className="funnel-swatch funnel-read" />Read</span><b>842 <small>67%</small></b><div className="funnel-track"><i style={{ width: "67%" }} /></div></div><div className="whatsapp-funnel-row"><span><i className="funnel-swatch funnel-clicked" />Clicked</span><b>214 <small>17%</small></b><div className="funnel-track"><i style={{ width: "17%" }} /></div></div><div className="whatsapp-funnel-row"><span><i className="funnel-swatch funnel-replied" />Replied</span><b>87 <small>7%</small></b><div className="funnel-track"><i style={{ width: "7%" }} /></div></div></div>
        <div className="whatsapp-panel-footer"><span><i className="agent-success-dot" />Delivery is healthy</span><strong>67% read · 7% replied <small>this week</small></strong></div>
      </section>
    </div>

    <div className="agent-channel-grid">
      <section className="agent-channel-card"><div className="agent-channel-heading"><span className="agent-channel-icon gmail-channel"><img src="/brand-icons/gmail.svg" alt="Gmail logo" /></span><div><span>Gmail</span><small>Email activity</small></div><b>↗</b></div><div className="agent-channel-stats"><div><strong>42</strong><small>Sent</small></div><div><strong>31</strong><small>Opened</small></div><div><strong>12</strong><small>Replied</small></div></div><p>4 follow-ups are waiting for a reply.</p></section>
      <section className="agent-channel-card"><div className="agent-channel-heading"><span className="agent-channel-icon calendly-channel"><img src="/brand-icons/calendly.svg" alt="Calendly logo" /></span><div><span>Calendly</span><small>Meeting activity</small></div><b>↗</b></div><div className="agent-meeting-row"><span className="agent-calendar-date">18<br /><small>DEC</small></span><div><strong>Product walkthrough</strong><small>Today · 4:30 PM · Neha Sharma</small></div></div><div className="agent-meeting-row"><span className="agent-calendar-date">19<br /><small>DEC</small></span><div><strong>Discovery call</strong><small>Tomorrow · 11:00 AM · Acme team</small></div></div></section>
      <section className="agent-channel-card"><div className="agent-channel-heading"><span className="agent-channel-icon crm-channel"><img src="/brand-icons/zoho.svg" alt="Zoho CRM logo" /></span><div><span>CRM</span><small>Relationship activity</small></div><b>↗</b></div><div className="agent-crm-stat"><strong>14</strong><span>new leads added</span><em>+8.2%</em></div><div className="agent-crm-progress"><span>Lead follow-up coverage</span><b>78%</b><div><i style={{ width: "78%" }} /></div></div><p>3 leads need your attention.</p></section>
    </div>
  </div>;
}

const todayReplyItems = [
  ["Reply to Priya · pricing question", "Kaveri Textiles · Renewal", "WhatsApp", "Follow-up", "22h open", "is-whatsapp"],
  ["Send revised proposal · Arjun K", "Northwind Traders · Expansion", "Gmail", "Quote", "overdue", "is-gmail"],
] as const;

const todayScheduledItems = [
  ["Confirm product demo · Divya R", "Sundaram Mills · Repeat order", "Calendly", "Tomorrow", "is-calendly"],
  ["Prep meeting brief · Rina P", "Atlantic Pilot · Discovery", "CRM", "3:30 PM", "is-crm"],
] as const;

function TodayTaskRow({ title, context, channel, status, timing, tone }: { title: string; context: string; channel: string; status: string; timing: string; tone: string }) {
  return <div className="today-task-row"><button className="today-task-check" type="button" aria-label={`Mark ${title} complete`}><span>✓</span></button><div className="today-task-copy"><strong>{title}</strong><small>{context}</small></div><div className="today-task-meta"><span className={`today-channel-badge ${tone}`}>{channel}</span><span className={`today-status-badge ${status === "Quote" ? "is-quote" : status === "Follow-up" ? "is-follow-up" : "is-call"}`}>{status}</span><time>{timing}</time></div></div>;
}

function TodayWorkboard() {
  return <div className="today-workboard">
    <div className="today-workboard-header"><div><span className="today-date-label">TUESDAY · 15 DEC</span><h1>What needs your attention today</h1></div><span className="today-owner">Owner · Yash Raj</span></div>
    <div className="today-agent-brief"><span className="today-brief-mark">✧</span><strong>Axevio Agent prepared your day.</strong><span>4 next steps · 2 replies ready for review · 1 meeting brief</span><time>just now</time></div>
    <section className="today-task-section"><div className="today-section-heading"><h2>Needs reply</h2><span>2</span></div>{todayReplyItems.map(([title, context, channel, status, timing, tone]) => <TodayTaskRow key={title} title={title} context={context} channel={channel} status={status} timing={timing} tone={tone} />)}</section>
    <section className="today-task-section"><div className="today-section-heading"><h2>Scheduled</h2><span>2</span></div>{todayScheduledItems.map(([title, context, channel, timing, tone]) => <TodayTaskRow key={title} title={title} context={context} channel={channel} status={channel === "Calendly" ? "Meeting" : "Call"} timing={timing} tone={tone} />)}</section>
  </div>;
}

function CompanyDetailIcon({ name }: { name: "building" | "location" | "call" | "person" | "quote" | "whatsapp" | "gmail" }) {
  if (name === "whatsapp" || name === "gmail") return <img className="company-detail-brand-icon" src={`/brand-icons/${name}.svg`} alt="" />;
  const paths = {
    building: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3" /></>,
    location: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></>,
    call: <><path d="M7 4h3l1.5 4-2 1.5a15 15 0 0 0 5 5l1.5-2 4 1.5v3c0 1-1 2-2 2C10.8 19.3 4.7 13.2 4 6c0-1 1-2 2-2Z" /></>,
    person: <><circle cx="12" cy="8" r="3" /><path d="M5 20c.6-3.5 2.8-5.5 7-5.5s6.4 2 7 5.5" /></>,
    quote: <><path d="M6 4h12v16H6z" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
  };
  return <svg className="company-detail-line-icon" style={{ width: 15, height: 15, minWidth: 15, minHeight: 15, display: "block", flex: "0 0 15px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function CompanyWorkspace() {
  const [tab, setTab] = useState("Overview");
  const tabs = ["Overview", "Timeline", "Contacts · 3", "Quotes · 2"];
  return <div className="company-detail-workspace">
    <section className="company-detail-header"><div className="company-detail-mark">KT</div><div className="company-detail-identity"><h1>Kaveri Textiles</h1><p><span><CompanyDetailIcon name="building" /> # ACC-2041</span><span><CompanyDetailIcon name="building" /> GSTIN 29ABCDE1234F1Z5</span><span><CompanyDetailIcon name="location" /> Bengaluru, KA</span></p></div><span className="company-health-status"><i /> On track</span></section>
    <nav className="company-detail-tabs" aria-label="Company details"><div>{tabs.map((item) => <button type="button" className={tab === item.split(" · ")[0] ? "active" : ""} onClick={() => setTab(item.split(" · ")[0])} key={item}>{item}</button>)}</div></nav>
    {tab === "Overview" && <div className="company-detail-grid"><section className="company-detail-panel company-timeline-panel"><div className="company-detail-panel-heading"><h2>Timeline</h2><span>Last 14 days</span></div><div className="company-timeline-list"><div><span className="company-timeline-icon"><CompanyDetailIcon name="call" /></span><p><strong>Renewal call · 32 min with Asha</strong><small>Call</small></p><time>Yesterday · 3:40 pm</time></div><div><span className="company-timeline-icon"><CompanyDetailIcon name="whatsapp" /></span><p><strong>“Could you send the updated pricing?”</strong><small>WhatsApp</small></p><time>Yesterday · 5:12 pm</time></div><div><span className="company-timeline-icon"><CompanyDetailIcon name="gmail" /></span><p><strong>Logistics confirms Friday slot</strong><small>Email</small></p><time>Today · 7:02 am</time></div></div></section><aside className="company-detail-side"><section className="company-detail-panel company-deal-panel"><div className="company-detail-panel-heading"><h2>Open deal</h2></div><strong>Annual supply · Renewal</strong><p>Owner · Meera S · ₹8,40,000</p><div className="company-deal-stages"><span>QUALIFIED</span><i>→</i><span className="active">NEGOTIATION</span><i>→</i><span>WON</span></div></section><section className="company-detail-panel company-contacts-panel"><div className="company-detail-panel-heading"><h2>Contacts</h2></div><div><span><CompanyDetailIcon name="person" /> Asha Rao</span><small>Procurement lead</small></div><div><span><CompanyDetailIcon name="person" /> Vikram S</span><small>CEO</small></div><div><span><CompanyDetailIcon name="person" /> Nandini D</span><small>Ops</small></div></section></aside></div>}
    {tab === "Timeline" && <section className="company-detail-panel company-tab-panel"><div className="company-detail-panel-heading"><h2>Timeline</h2><span>All activity</span></div><p className="company-tab-empty">Company activity from WhatsApp, Gmail, Calendly and CRM will appear here.</p></section>}
    {tab === "Contacts" && <section className="company-detail-panel company-tab-panel"><div className="company-detail-panel-heading"><h2>Contacts</h2><span>3 contacts</span></div>{["Asha Rao · Procurement lead", "Vikram S · CEO", "Nandini D · Ops"].map((contact) => <div className="company-contact-row" key={contact}><span><CompanyDetailIcon name="person" /></span><strong>{contact}</strong></div>)}</section>}
    {tab === "Quotes" && <section className="company-detail-panel company-tab-panel"><div className="company-detail-panel-heading"><h2>Quotes</h2><span>2 quotes</span></div>{["Annual supply renewal · ₹8,40,000", "Spring-line pricing · Awaiting review"].map((quote) => <div className="company-contact-row" key={quote}><span><CompanyDetailIcon name="quote" /></span><strong>{quote}</strong><small>CRM</small></div>)}</section>}
  </div>;
}

export function MainModulePage({ page }: { page: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [title, subtitle, action] = pageDetails[page] ?? pageDetails.Dashboard;
  return <main className={`workspace-page main-module-page ${page === "Contacts" ? "contacts-module-page" : ""}`}><aside className={`workspace-sidebar ${menuOpen ? "is-open" : ""} ${collapsed ? "is-collapsed" : ""}`}><div className="workspace-brand"><span className="workspace-brand-mark">|</span><span className="workspace-brand-name">Axevio</span><button className="workspace-collapse-button" type="button" onClick={() => { if (window.matchMedia("(max-width:700px)").matches) setMenuOpen(false); else setCollapsed(value => !value); }} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}><svg className="workspace-collapse-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={collapsed ? "M8 7l5 5-5 5M14 7l5 5-5 5" : "M16 7l-5 5 5 5M10 7l-5 5 5 5"} /></svg></button></div><nav>{navGroups.map((group) => <div className="workspace-nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([icon, label]) => <Link className={label === page ? "active" : ""} href={label === "WhatsApp" ? "/dashboard/whatsapp" : label === "Gmail" ? "/dashboard/gmail" : label === "CRM" ? "/dashboard/crm" : `/dashboard/${dashboardRouteByLabel[label] ?? "home"}`} onClick={() => setMenuOpen(false)} key={label}><span><WorkspaceIcon name={icon} /></span>{label}</Link>)}</div>)}</nav><div className="workspace-user-profile"><div className="workspace-profile-image" aria-hidden="true">YR</div><div className="workspace-profile-copy"><strong>Yash Raj</strong><small>demo@axevio.ai</small></div><button className="workspace-logout-button" type="button" onClick={() => window.location.assign("/sign-in")} aria-label="Log out" title="Log out"><svg className="workspace-logout-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M9 12h12" /></svg></button></div></aside><section className={`workspace-main ${collapsed ? "is-sidebar-collapsed" : ""}`}><header className="workspace-topbar"><button className="workspace-menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">☰</button><div className="workspace-page-title"><span>Axevio</span><b>/</b><strong>{title}</strong></div></header><div className="main-module-content">{page === "Dashboard" ? <AgentCommandCenter /> : page === "Today" ? <TodayWorkboard /> : page === "Companies" ? <CompanyWorkspace /> : page === "Contacts" ? <ContactDirectory /> : <><div className="main-module-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action && <button className="main-module-primary">＋ {action}</button>}</div><EmptyModule title={title} text={`Your ${title.toLowerCase()} data will appear here once you connect the relevant workspace tools.`} action={action} /></>}</div></section></main>;
}
