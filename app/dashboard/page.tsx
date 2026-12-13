"use client";

import { useState } from "react";

export const navGroups = [
  { label: "Overview", items: [["dashboard", "Home"], ["today", "Today"]] },
  { label: "Engage", items: [["whatsapp", "WhatsApp"], ["gmail", "Gmail"], ["contacts", "Contacts"], ["accounts", "Companies"], ["crm", "CRM"], ["meetings", "Bookings"]] },
  { label: "Automate", items: [["flows", "Flows"], ["approvals", "Approvals"], ["templates", "Templates"]] },
  { label: "Insights", items: [["activities", "Activity"], ["reports", "Analytics"], ["run-history", "Run History"]] },
  { label: "Workspace", items: [["integrations", "Integrations"], ["team", "Team & Roles"], ["settings", "Settings"], ["billing", "Billing"]] },
] as const;

export const dashboardRouteByLabel: Record<string, string> = { Home: "home", Today: "today", Contacts: "contacts", Companies: "companies", Bookings: "bookings", Flows: "flows", Approvals: "approvals", Templates: "templates", Activity: "activity", Analytics: "analytics", "Run History": "run-history", Integrations: "integrations", "Team & Roles": "team-roles", Settings: "settings", Billing: "billing" };

export const whatsappNavGroups = [
  { label: "Conversations", items: [["inbox", "Inbox"], ["reports", "Chat Analytics"], ["assign", "Chat Assignment"]] },
  { label: "Marketing", items: [["campaigns", "Campaigns"], ["segments", "Segments"], ["campaign-reports", "Campaign Reports"]] },
  { label: "Automation", items: [["automations", "Basic Automations"], ["reply", "Custom Auto Reply"], ["workflows", "Workflows"], ["intent", "AI Intent Matching"], ["ai-agent", "WhatsApp AI Agent"]] },
  { label: "Utilities", items: [["forms", "WhatsApp Forms"], ["lists", "Interactive Lists"]] },
  { label: "Commerce", items: [["commerce-settings", "Commerce Settings"], ["catalog", "Catalog"], ["checkout", "Checkout Bot"], ["orders", "Order Panel"]] },
] as const;

type WorkspaceIconName = (typeof navGroups)[number]["items"][number][0] | (typeof whatsappNavGroups)[number]["items"][number][0];

export function WorkspaceIcon({ name }: { name: WorkspaceIconName }) {
  if (name === "whatsapp") return <svg className="workspace-nav-icon workspace-nav-brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.89-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42Z" /></svg>;

  const common = { className: "workspace-nav-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const icons: Record<WorkspaceIconName, React.ReactNode> = {
    today: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    dashboard: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M10 4v16" /></>,
    accounts: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7h6M9 11h6M9 15h6M9 19h2" /></>,
    contacts: <><circle cx="9" cy="9" r="3" /><circle cx="16" cy="10" r="2.5" /><path d="M3.5 20c.5-3.4 2.4-5 5.5-5s5 1.6 5.5 5M14 15.5c2.8 0 4.6 1.4 5 4.5" /></>,
    activities: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="m8 12 2.5 2.5L16 9" /></>,
    whatsapp: <><circle cx="12" cy="12" r="8" /><path d="M8.5 18.5 7 21l3-1.2M9 9.5c.2 2.2 2.2 4.3 4.5 5l1.3-1.3" /></>,
    gmail: <><path d="M4 6.5 12 13l8-6.5" /><rect x="4" y="5" width="16" height="14" rx="2" /></>,
    meetings: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h.1M12 14h.1M16 14h.1M8 17h.1M12 17h.1" /></>,
    crm: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M10 4v16M16 10v10" /></>,
    automations: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /><circle cx="12" cy="12" r="4" /></>,
    flows: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="12" r="2" /><circle cx="6" cy="18" r="2" /><path d="M8 6h4a4 4 0 0 1 4 4v0M16 14a4 4 0 0 1-4 4H8" /></>,
    approvals: <><path d="M5 12.5 9.5 17 19 7.5" /><circle cx="12" cy="12" r="9" /></>,
    templates: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></>,
    reports: <><path d="M5 20V10M12 20V5M19 20v-8" /><path d="M3 20h18" /></>,
    "run-history": <><path d="M4 6h16M4 12h16M4 18h10" /><circle cx="18" cy="18" r="3" /><path d="M18 16.5V18l1 1" /></>,
    integrations: <><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M9 17v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2" /><rect x="3" y="7" width="18" height="10" rx="3" /><path d="M8 12h8" /></>,
    team: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3.5 20c.5-3.5 2.4-5.5 5.5-5.5s5 2 5.5 5.5M15 15c2.5.2 4.2 1.8 4.7 4.5" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.6v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.5-1H6v-2.6h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.6v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" /></>,
    billing: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></>,
    inbox: <><path d="M4 5h16v12H4z" /><path d="M4 14h4l2 2h4l2-2h4" /></>,
    assign: <><circle cx="9" cy="8" r="3" /><path d="M3 20c.5-3.5 2.5-5.5 6-5.5s5.5 2 6 5.5M17 8v6M14 11h6" /></>,
    campaigns: <><path d="M4 7h16M4 12h11M4 17h7" /><circle cx="18" cy="17" r="2" /></>,
    segments: <><path d="M4 5h16l-6 7v5l-4 2v-7z" /></>,
    "campaign-reports": <><path d="M5 20V10M12 20V5M19 20v-8" /><path d="M3 20h18" /></>,
    reply: <><path d="M5 6h14v10H9l-4 3z" /><path d="M8 10h8M8 13h5" /></>,
    workflows: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="12" r="2" /><circle cx="6" cy="18" r="2" /><path d="M8 6h4a4 4 0 0 1 4 4v0M16 14a4 4 0 0 1-4 4H8" /></>,
    intent: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /><circle cx="12" cy="12" r="4" /></>,
    "ai-agent": <><rect x="4" y="6" width="16" height="12" rx="4" /><path d="M8 12h.1M12 12h.1M16 12h.1M12 3v3M8 20v1M16 20v1" /></>,
    forms: <><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
    lists: <><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></>,
    "commerce-settings": <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.6v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.5-1H6v-2.6h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.6v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" /></>,
    catalog: <><path d="M4 7h16v13H4z" /><path d="M8 7V5h8v2M8 12h8M8 16h5" /></>,
    checkout: <><path d="M4 5h16l-1.5 9h-12z" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /><path d="M4 5 3 3H1" /></>,
    orders: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  };
  return <svg {...common}>{icons[name]}</svg>;
}

function WhatsAppPageFrame({ title, subtitle, action, hideHeading = false, children }: { title: string; subtitle: string; action?: string; hideHeading?: boolean; children: React.ReactNode }) {
  return <div className="whatsapp-page-content">
    {!hideHeading && <div className="whatsapp-page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action && <button className="whatsapp-outline-action">＋ {action}</button>}</div>}
    {children}
  </div>;
}

function WhatsAppEmptyState({ title, text, action }: { title: string; text: string; action?: string }) {
  return <div className="whatsapp-empty"><div className="whatsapp-empty-mark">＋</div><h2>{title}</h2><p>{text}</p>{action && <button className="whatsapp-primary-action">{action}</button>}</div>;
}

function WhatsAppTable({ columns, rows = [] }: { columns: string[]; rows?: string[][] }) {
  return <div className="whatsapp-table"><div className="whatsapp-table-row whatsapp-table-head">{columns.map((column) => <span key={column}>{column}</span>)}</div>{rows.length ? rows.map((row, index) => <div className="whatsapp-table-row" key={index}>{row.map((cell, cellIndex) => <span key={cellIndex}>{cell}</span>)}</div>) : <WhatsAppEmptyState title="No results found" text="Data will appear here once your WhatsApp activity begins." />}</div>;
}

export function WhatsAppPage({ page }: { page: string }) {
  switch (page) {
    case "Inbox":
      return <WhatsAppPageFrame title="Inbox" subtitle="Manage customer conversations and keep your team in sync." hideHeading><div className="whatsapp-inbox-toolbar"><button className="selected">WhatsApp</button><button>Open Chats⌄</button><button>Assignee⌄</button><button>Reply Status⌄</button><button>Read / Unread⌄</button><button>Response Window⌄</button></div><div className="whatsapp-inbox-layout"><section className="whatsapp-inbox-list"><div className="whatsapp-inbox-list-heading"><strong>Open Chats</strong><span>0</span></div><div className="whatsapp-inbox-search">⌕ <span>Search conversations</span></div><div className="whatsapp-inbox-list-empty"><div>＋</div><strong>No Chats Found</strong><span>Try adjusting your filters to see more conversations.</span></div></section><section className="whatsapp-conversation-empty"><div className="whatsapp-conversation-icon">◌</div><h2>Select a conversation</h2><p>Choose a chat from the list to view messages and reply to your customer.</p></section></div></WhatsAppPageFrame>;
    case "Chat Analytics":
      return <WhatsAppPageFrame title="Conversation Analytics" subtitle="Find out if customers are getting timely responses and their issues resolved quickly."><div className="whatsapp-filter-bar"><button>Events⌄</button><button>Tags⌄</button><button>Last 7 days⌄</button><button>Export data ↗</button></div><div className="whatsapp-card-grid">{["Total Conversations", "Responded", "Resolved", "First response wait", "Average response wait", "Resolution time"].map((label) => <div className="whatsapp-metric-card" key={label}><small>{label}</small><strong>0</strong><span>No data yet</span></div>)}</div><div className="whatsapp-panel"><h2>Automation Messages Sent</h2><div className="whatsapp-mini-grid">{["Out of Office Message", "Welcome Message", "Delayed Message", "Workflow Conversations", "Custom Auto Replies"].map((label) => <div key={label}><span>{label}</span><strong>0</strong></div>)}</div></div></WhatsAppPageFrame>;
    case "Chat Assignment":
      return <WhatsAppPageFrame title="Chat Assignment" subtitle="Control how incoming conversations are routed to your agents." action="New Rule"><div className="whatsapp-info-banner"><strong>When does Chat Assignment apply?</strong> Only for a brand-new customer or when a conversation moves from Closed to Open.</div><div className="whatsapp-panel"><h2>Default Assignment Rule</h2><p>Choose one way to distribute conversations that do not match a custom rule.</p><div className="whatsapp-option-grid"><div><strong>Round Robin</strong><span>Fixed rotation through each agent.</span><b>Best for: predictable turn-taking.</b></div><div><strong>Equal Load Balancing</strong><span>Assigns to the agent with the fewest open chats.</span><b>Best for: uneven availability.</b></div></div><div className="whatsapp-warning">No default rule selected. Unmatched conversations will remain unassigned.</div></div><div className="whatsapp-toggle-row"><div><strong>Assign only to Online agents</strong><span>Skip agents who are Away or Offline.</span></div><span className="whatsapp-toggle" /></div></WhatsAppPageFrame>;
    case "Campaigns":
      return <WhatsAppPageFrame title="Campaigns" subtitle="Create and manage WhatsApp broadcasts and trigger-based messages." action="New Campaign"><div className="whatsapp-tabs"><button className="selected">One Time Campaigns</button><button>Ongoing Campaigns</button><button>API Campaigns</button></div><div className="whatsapp-filter-bar"><button>Status⌄</button><button>Category⌄</button><button>Created by⌄</button><button>Date set live⌄</button></div><WhatsAppTable columns={["Campaign name", "Status", "Category", "Created by", "Date set live"]} /></WhatsAppPageFrame>;
    case "Segments":
      return <WhatsAppPageFrame title="Segments" subtitle="Create and update audience segments." action="Create New Segment"><WhatsAppEmptyState title="No segments yet" text="Create segments to organize and filter your contacts more efficiently." action="Create New Segment" /></WhatsAppPageFrame>;
    case "Campaign Reports":
      return <WhatsAppPageFrame title="Campaign Reports" subtitle="Generate delivery, engagement and conversion reports for WhatsApp campaigns." action="Generate a Report"><div className="whatsapp-panel"><h2>Report delivery</h2><p>Generate a report and receive the complete campaign data by email.</p><div className="whatsapp-report-row"><span>Report email</span><strong>demo@axevio.ai</strong><button className="whatsapp-outline-action">Generate</button></div></div></WhatsAppPageFrame>;
    case "Basic Automations":
      return <WhatsAppPageFrame title="Basic Automations" subtitle="Set up Welcome, Out of Office and Delayed Response messages."><div className="whatsapp-panel"><div className="whatsapp-working-hours"><h2>Working hours</h2><strong>Mon–Fri · 10:00 AM–6:00 PM</strong></div>{[["Out of Office Message", "Reply outside working hours."], ["Welcome Message", "Greet new customers and returning customers after 24 hours."], ["Delayed Response Message", "Reply when your team is delayed."]].map(([title, text]) => <div className="whatsapp-automation-row" key={title}><div><strong>{title}</strong><span>{text}</span></div><button className="whatsapp-outline-action">Setup</button></div>)}</div></WhatsAppPageFrame>;
    case "Custom Auto Reply":
      return <WhatsAppPageFrame title="Custom Auto Replies" subtitle="Auto-reply to specific customer questions." action="Add New Custom Reply"><div className="whatsapp-info-banner"><strong>AI Intent Matching</strong> can route customer messages to the correct existing auto-reply or workflow.</div><WhatsAppTable columns={["Trigger", "Action type", "Action preview", "Conversations sent", "Created / Updated"]} /></WhatsAppPageFrame>;
    case "Workflows":
      return <WhatsAppPageFrame title="Workflows" subtitle="Build multi-step WhatsApp chatbot flows." action="New Workflow"><div className="whatsapp-panel"><div className="whatsapp-workflow-banner"><strong>AI Intent Matching for your WhatsApp automations</strong><span>Understand customer messages and trigger the correct existing flow.</span></div></div><WhatsAppTable columns={["Trigger", "Action type", "Workflow name", "Conversation sent", "Created / Updated"]} rows={[["--", "Workflow", "Lead capture and follow-up", "0", "Today"], ["--", "Workflow", "Order processing and fulfillment", "0", "Today"], ["--", "Workflow", "Returns and refund management", "0", "Today"]]} /></WhatsAppPageFrame>;
    case "AI Intent Matching":
      return <WhatsAppPageFrame title="AI Intent Matching" subtitle="Get AI to select the right reply for customers." action="Enable AI Intent Match"><div className="whatsapp-intent-layout"><div className="whatsapp-intent-visual"><div className="whatsapp-message-card"><small>Customer Message</small><strong>Where is my order and when will it arrive?</strong></div><div className="whatsapp-message-card whatsapp-message-success"><small>Workflow Triggered</small><strong>Order Tracking Workflow</strong></div></div><div className="whatsapp-intent-points">{[["Understands messages", "Works even when keywords do not match."], ["Triggers the right automation", "Fires the correct auto-reply or workflow."], ["Zero setup required", "Works with flows you already built."]].map(([title, text]) => <div key={title}><b>✓</b><span><strong>{title}</strong>{text}</span></div>)}</div></div><div className="whatsapp-pricing-note">₹0.2 per successful intent match will be deducted from the wallet.</div></WhatsAppPageFrame>;
    case "WhatsApp AI Agent":
      return <WhatsAppPageFrame title="Build your AI Agents" subtitle="Train AI agents to handle conversations, answer questions and qualify leads."><div className="whatsapp-ai-grid">{[["AI Leads Agent", "Identify and qualify potential customers.", "Website URL · Documents · Lead fields"], ["AI Support Agent", "Answer support questions using your knowledge sources.", "Website URL · Documents"], ["AI Sales Agent", "Guide customers through their buying journey.", "Website URL · Documents · Meta Catalog"]].map(([title, text, resources]) => <div className="whatsapp-ai-card" key={title}><span className="whatsapp-ai-mark">✦</span><h2>{title}</h2><p>{text}</p><small>TRAINING RESOURCES</small><strong>{resources}</strong><button className="whatsapp-outline-action">Configure Agent</button></div>)}</div><div className="whatsapp-info-banner"><strong>Works alongside existing workflows.</strong> Existing automations always take priority.</div></WhatsAppPageFrame>;
    case "WhatsApp Forms":
      return <WhatsAppPageFrame title="WhatsApp Forms" subtitle="Transform lead generation through interactive WhatsApp Forms." action="Create New Form"><div className="whatsapp-tabs"><button className="selected">View All Forms</button><button>Create New Form</button><button>Sync Data</button><button>Filter</button></div><WhatsAppTable columns={["Form name", "Form ID", "Status", "Responses"]} /></WhatsAppPageFrame>;
    case "Interactive Lists":
      return <WhatsAppPageFrame title="Interactive Lists" subtitle="Set up and manage interactive list messages for your account." action="Include new Reply"><div className="whatsapp-info-banner"><strong>Automate conversations with users.</strong> List messages help customers choose common questions quickly.</div><div className="whatsapp-panel"><h2>Interactive list message</h2><p>Add up to 10 options and connect each option to a custom auto reply.</p>{["Product details", "Payment issue", "Delivery question", "Something else"].map((item) => <div className="whatsapp-list-row" key={item}><span>☷</span><strong>{item}</strong><button>⋮</button></div>)}</div></WhatsAppPageFrame>;
    case "Commerce Settings":
      return <WhatsAppPageFrame title="Commerce Settings" subtitle="Set up WhatsApp catalog messages for your account."><div className="whatsapp-commerce-hero"><div><h2>Start selling on WhatsApp</h2><p>Send catalogs through campaigns and auto-replies. Customers can place orders through carts.</p><button className="whatsapp-outline-action">Learn More</button></div><div className="whatsapp-commerce-art">▦　→　▤</div></div>{[["1", "Add products to your WhatsApp Store", "Upload CSV or connect Facebook Catalog"], ["2", "Setup messages for product collections & catalogs", "Send collections as list and catalog messages"], ["3", "Send catalogs in campaigns", "Attach product collections to campaigns"], ["4", "Send catalogs in auto replies", "Trigger catalogs when customers select a collection"], ["5", "Autocheckout workflow", "Collect address, payment and place the order"], ["6", "Order enquiries", "See enquiries and orders from customers"]].map(([number, title, text]) => <div className="whatsapp-step-row" key={number}><b>{number}</b><div><strong>{title}</strong><span>{text}</span></div><span>⌄</span></div>)}</WhatsAppPageFrame>;
    case "Catalog":
      return <WhatsAppPageFrame title="Catalog" subtitle="Manage products that can be shared on WhatsApp."><WhatsAppEmptyState title="No catalog found" text="Upload your product CSV or connect a Facebook catalog to get started." action="Upload CSV" /><div className="whatsapp-centered-link">OR　<button className="whatsapp-outline-action">Set up a FB catalog ↗</button></div></WhatsAppPageFrame>;
    case "Checkout Bot":
      return <WhatsAppPageFrame title="Auto Checkout Flow" subtitle="Convert WhatsApp carts into final orders using a guided checkout workflow." action="Set Live"><div className="whatsapp-info-banner">To use the workflow, Catalog should be connected to WhatsApp first.</div><div className="whatsapp-flow-canvas"><div className="whatsapp-flow-node"><small>TRIGGER POINT</small><strong>4 items · ₹12,000 estimated total</strong><span>View Sent Cart</span></div><div className="whatsapp-flow-line">Yes ↓</div><div className="whatsapp-flow-node"><strong>Would you like to proceed?</strong><span>Yes　　No</span></div><div className="whatsapp-flow-node"><strong>Collect shipping address</strong><span>Name · Pincode · City · Street address</span></div><div className="whatsapp-flow-node"><strong>Confirm payment settings</strong><span>Cash on Delivery · Order placed</span></div></div></WhatsAppPageFrame>;
    case "Order Panel":
      return <WhatsAppPageFrame title="Your Orders" subtitle="Track your WhatsApp orders." action="Export CSV"><div className="whatsapp-filter-bar"><button>Today⌄</button><button>Order Status⌄</button><button>Payment Status⌄</button><button>Fulfillment Status⌄</button><button>Get Order Webhooks</button></div><WhatsAppTable columns={["Customer name", "Cart date", "Order ID", "Order details", "Order status", "Payment status", "Fulfillment status"]} /></WhatsAppPageFrame>;
    default:
      return <WhatsAppPageFrame title="WhatsApp" subtitle="Manage conversations, automation and commerce in one workspace."><WhatsAppEmptyState title="Choose a WhatsApp module" text="Select a page from the WhatsApp sidebar to get started." /></WhatsAppPageFrame>;
  }
}

export default function DashboardPage() {
  const [active, setActive] = useState("Companies");
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  function toggleSidebar() {
    setCollapsed((value) => !value);
    setMenuOpen(false);
  }

  return (
    <main className="workspace-page">
      <aside className={`workspace-sidebar ${menuOpen ? "is-open" : ""} ${collapsed ? "is-collapsed" : ""}`}>
        <div className="workspace-brand"><span className="workspace-brand-mark">|</span><span className="workspace-brand-name">Axevio</span><button className="workspace-collapse-button" onClick={toggleSidebar} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}><svg className="workspace-collapse-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={collapsed ? "M8 7l5 5-5 5M14 7l5 5-5 5" : "M16 7l-5 5 5 5M10 7l-5 5 5 5"} /></svg></button></div>
        <nav>
          {navGroups.map((group) => <div className="workspace-nav-group" key={group.label}>
            <p>{group.label}</p>
            {group.items.map(([icon, label]) => <button className={active === label ? "active" : ""} aria-current={active === label ? "page" : undefined} key={label} onClick={() => { if (["WhatsApp", "Gmail", "CRM"].includes(label)) { window.localStorage.setItem("axevio-main-sidebar-collapsed", "true"); window.location.assign(`/dashboard/${label === "WhatsApp" ? "whatsapp" : label.toLowerCase()}`); return; } window.location.assign(`/dashboard/${dashboardRouteByLabel[label] ?? "home"}`); }}><span><WorkspaceIcon name={icon} /></span>{label}</button>)}
          </div>)}
        </nav>
        <div className="workspace-user-profile">
          <div className="workspace-profile-image" aria-hidden="true">YR</div>
          <div className="workspace-profile-copy"><strong>Yash Raj</strong><small>demo@axevio.ai</small></div>
          <button className="workspace-logout-button" type="button" onClick={() => window.location.assign("/sign-in")} aria-label="Log out" title="Log out"><svg className="workspace-logout-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M9 12h12" /></svg></button>
        </div>
      </aside>

      <section className={collapsed ? "workspace-main is-sidebar-collapsed" : "workspace-main"}>
        <header className="workspace-topbar">
          <button className="workspace-menu-button" onClick={() => { setMenuOpen(true); setCollapsed(false); }} aria-label="Open menu">☰</button>
        </header>
      </section>
    </main>
  );
}
