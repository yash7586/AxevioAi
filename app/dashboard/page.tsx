"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import WhatsAppAccountOverview from "./whatsapp/account-overview";
import "./whatsapp/inbox-filters.css";

export const navGroups = [
  { label: "Overview", items: [["dashboard", "Dashboard"], ["today", "Today"]] },
  { label: "Engage", items: [["whatsapp", "WhatsApp"], ["gmail", "Gmail"], ["contacts", "Contacts"], ["accounts", "Companies"], ["crm", "CRM"], ["meetings", "Bookings"]] },
  { label: "Automate", items: [["flows", "Flows"], ["approvals", "Approvals"], ["templates", "Templates"]] },
  { label: "Insights", items: [["activities", "Activity"], ["reports", "Analytics"], ["run-history", "Run History"]] },
  { label: "Workspace", items: [["integrations", "Integrations"], ["team", "Team & Roles"], ["settings", "Settings"], ["billing", "Billing"]] },
] as const;

export const dashboardRouteByLabel: Record<string, string> = { Dashboard: "home", Today: "today", Contacts: "contacts", Companies: "companies", Bookings: "bookings", Flows: "flows", Approvals: "approvals", Templates: "templates", Activity: "activity", Analytics: "analytics", "Run History": "run-history", Integrations: "integrations", "Team & Roles": "team-roles", Settings: "settings", Billing: "billing" };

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

type WhatsAppAssignmentRule = "round-robin" | "equal-load";
type WhatsAppAssignmentSettingsState = { rule: WhatsAppAssignmentRule | null; onlineOnly: boolean };
const assignmentSettingsStorageKey = "axevio-whatsapp-assignment-settings";

function WhatsAppAssignmentSettings() {
  const [savedSettings, setSavedSettings] = useState<WhatsAppAssignmentSettingsState>({ rule: null, onlineOnly: false });
  const [draftSettings, setDraftSettings] = useState<WhatsAppAssignmentSettingsState>({ rule: null, onlineOnly: false });
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(assignmentSettingsStorageKey);
      if (!stored) return;
      const parsed = JSON.parse(stored) as Partial<WhatsAppAssignmentSettingsState>;
      const settings: WhatsAppAssignmentSettingsState = {
        rule: parsed.rule === "round-robin" || parsed.rule === "equal-load" ? parsed.rule : null,
        onlineOnly: parsed.onlineOnly === true,
      };
      setSavedSettings(settings);
      setDraftSettings(settings);
    } catch {
      window.localStorage.removeItem(assignmentSettingsStorageKey);
    }
  }, []);

  const saveSettings = () => {
    try {
      window.localStorage.setItem(assignmentSettingsStorageKey, JSON.stringify(draftSettings));
      setSavedSettings(draftSettings);
      setStatus("Settings saved on this device. Live chat routing is not connected.");
    } catch {
      setStatus("Could not save settings in this browser.");
    }
  };

  const cancelChanges = () => {
    setDraftSettings(savedSettings);
    setStatus("");
  };

  const ruleName = draftSettings.rule === "round-robin" ? "Round Robin" : draftSettings.rule === "equal-load" ? "Equal Load Balancing" : null;

  return <div className="whatsapp-assignment-settings">
    <div className="whatsapp-info-banner"><strong>When does Chat Assignment apply?</strong><span>Only for a brand-new customer or when a conversation moves from Closed to Open.</span></div>
    <div className="whatsapp-panel whatsapp-assignment-panel">
      <h2>Default Assignment Rule</h2>
      <p>Choose one way to distribute conversations that do not match a custom rule.</p>
      <div className="whatsapp-option-grid">
        <label className={`whatsapp-assignment-option ${draftSettings.rule === "round-robin" ? "selected" : ""}`}>
          <input type="checkbox" checked={draftSettings.rule === "round-robin"} onChange={() => { setDraftSettings(current => ({ ...current, rule: current.rule === "round-robin" ? null : "round-robin" })); setStatus(""); }} />
          <span className="whatsapp-assignment-checkbox" aria-hidden="true">✓</span>
          <strong>Round Robin</strong><span>Fixed rotation through each agent.</span><b>Best for: predictable turn-taking.</b>
        </label>
        <label className={`whatsapp-assignment-option ${draftSettings.rule === "equal-load" ? "selected" : ""}`}>
          <input type="checkbox" checked={draftSettings.rule === "equal-load"} onChange={() => { setDraftSettings(current => ({ ...current, rule: current.rule === "equal-load" ? null : "equal-load" })); setStatus(""); }} />
          <span className="whatsapp-assignment-checkbox" aria-hidden="true">✓</span>
          <strong>Equal Load Balancing</strong><span>Assigns to the agent with the fewest open chats.</span><b>Best for: uneven availability.</b>
        </label>
      </div>
      <div className="whatsapp-warning">{ruleName ? `${ruleName} selected. Save changes to store this preference.` : "No default rule selected. Unmatched conversations will remain unassigned."}</div>
      <div className="whatsapp-toggle-row">
        <label className="whatsapp-assignment-online-option"><input type="checkbox" checked={draftSettings.onlineOnly} onChange={event => { setDraftSettings(current => ({ ...current, onlineOnly: event.target.checked })); setStatus(""); }} /><span className="whatsapp-assignment-checkbox" aria-hidden="true">✓</span><span><strong>Assign only to Online agents</strong><small>Skip agents who are Away or Offline.</small></span></label>
        <div className="whatsapp-assignment-actions"><button type="button" className="whatsapp-assignment-cancel" onClick={cancelChanges}>Cancel</button><button type="button" className="whatsapp-assignment-save" onClick={saveSettings}>Save changes</button></div>
      </div>
      <p className="whatsapp-assignment-status" role="status">{status || "Settings are stored only in this browser; connect a routing service to apply them to live chats."}</p>
    </div>
  </div>;
}

function WhatsAppEmptyState({ title, text, action }: { title: string; text: string; action?: string }) {
  return <div className="whatsapp-empty"><div className="whatsapp-empty-mark">＋</div><h2>{title}</h2><p>{text}</p>{action && <button className="whatsapp-primary-action">{action}</button>}</div>;
}

function WhatsAppSampleWindowIndicator() {
  const [open, setOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !popoverRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return <div className="whatsapp-sample-window-wrap" ref={popoverRef}>
    <button type="button" className="whatsapp-sample-window" aria-label="Sample preview: 24 hour window open, 15 hours 55 minutes remaining" aria-expanded={open} aria-controls="whatsapp-sample-window-details" onClick={() => setOpen(value => !value)}>
      <svg className="whatsapp-sample-window-ring" viewBox="0 0 32 32" aria-hidden="true"><circle className="track" cx="16" cy="16" r="12"/><circle className="progress" cx="16" cy="16" r="12"/></svg>
      <span className="whatsapp-sample-window-time">15:55:03</span><span className="whatsapp-sample-window-left">LEFT</span>
    </button>
    {open && <div className="whatsapp-window-popover" id="whatsapp-sample-window-details" role="dialog" aria-label="Customer service window details">
      <strong>Customer service window</strong>
      <div className="whatsapp-window-status"><span />Open</div>
      <div className="whatsapp-window-remaining"><span>Time remaining</span><b>15:55:03</b></div>
      <p>24-hour window from the customer’s latest message.</p>
      <small>Sample preview · illustrative timing</small>
    </div>}
  </div>;
}

function WhatsAppSampleContactProfile({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState("Info");
  const activeTabButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);
  useEffect(() => {
    activeTabButtonRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [activeTab]);

  const tabs = [
    ["Info", "info"], ["Media & docs", "media"], ["Cart", "cart"],
    ["Orders", "orders"], ["Tracking", "tracking"], ["Insights", "insights"],
    ["Payments", "payments"], ["Leads", "leads"], ["Campaigns", "campaigns"],
    ["Attributes", "attributes"], ["Tags", "tags"], ["Notes", "notes"],
    ["Lead Stage", "lead-stage"], ["Ecomm+ Orders", "ecomm-orders"], ["Customer Journey", "journey"],
  ];
  const emptyCopy: Record<string, string> = {
    "Media & docs": "No media or documents in this sample conversation.",
    Cart: "No cart details in this sample preview.",
    Orders: "No order details in this sample preview.",
    Tracking: "No tracking details in this sample preview.",
    Insights: "Conversation insights will appear when real chat data is connected.",
    Payments: "Payment records linked to this customer will appear here.",
    Leads: "Leads linked to this contact will appear here.",
    Campaigns: "Campaign interactions for this customer will appear here.",
    Attributes: "Custom contact attributes will appear here when configured.",
    Tags: "Tags added to this contact will appear here.",
    Notes: "Team notes saved for this contact will appear here.",
    "Lead Stage": "The current CRM lead stage will appear here when linked.",
    "Ecomm+ Orders": "Ecommerce orders connected to this customer will appear here.",
    "Customer Journey": "Customer activity and journey events will appear here.",
  };

  return <div className="whatsapp-contact-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="whatsapp-contact-dialog" role="dialog" aria-modal="true" aria-label="Sample customer profile">
      <aside className="whatsapp-contact-sidebar"><h2>Contact</h2><nav aria-label="Contact details sections">{tabs.map(([label, icon]) => <button type="button" key={label} ref={activeTab === label ? activeTabButtonRef : undefined} className={activeTab === label ? "active" : ""} onClick={() => setActiveTab(label)}><svg viewBox="0 0 24 24" aria-hidden="true">{icon === "info" ? <><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="9" r="2.5"/><path d="M7.5 18c.5-2.4 2-3.7 4.5-3.7s4 1.3 4.5 3.7M12 1v3"/></> : icon === "media" ? <><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><circle cx="9" cy="9" r="1.5"/><path d="m5 18 5-5 3 3 2-2 4 4"/></> : icon === "cart" || icon === "ecomm-orders" ? <><path d="M3 4h2l2.2 11h10.9l2-8H6"/><circle cx="9" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/></> : icon === "orders" ? <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></> : icon === "tracking" ? <><path d="M3 7h12v11H3zM15 11h4l3 3v4h-7"/><circle cx="7" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></> : icon === "payments" ? <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 15h4"/></> : icon === "leads" ? <><circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M18 8v6m-3-3h6"/></> : icon === "campaigns" ? <><path d="M4 14V9a2 2 0 0 1 2-2h3l9-4v17l-9-4H6a2 2 0 0 1-2-2ZM9 16l2 5h4l-2.5-4"/><path d="M21 8v7"/></> : icon === "attributes" ? <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></> : icon === "tags" ? <><path d="m20 13-7 7a2 2 0 0 1-3 0l-7-7V4h9l8 8a1 1 0 0 1 0 1Z"/><circle cx="8" cy="8" r="1"/></> : icon === "notes" ? <><path d="M5 3h14v18l-4-3H5zM8 8h8M8 12h8"/></> : icon === "lead-stage" ? <><path d="M5 21V4M5 5h13l-2 4 2 4H5"/></> : icon === "journey" ? <><circle cx="6" cy="6" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h3a3 3 0 0 1 3 3v0a3 3 0 0 0 3 3M8 18h3a3 3 0 0 0 3-3"/></> : <><path d="M4 19V5M4 19h17"/><path d="m8 15 3-4 3 2 5-7"/></>}</svg><span>{label}</span><svg className="whatsapp-contact-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button>)}</nav></aside>
      <div className="whatsapp-contact-content"><header><strong>{activeTab}</strong><button type="button" onClick={onClose}>Close</button></header>
        {activeTab === "Info" ? <div className="whatsapp-contact-info"><div className="whatsapp-contact-identity"><span className="whatsapp-contact-avatar">S</span><strong>Sample Customer</strong></div><div className="whatsapp-contact-status-card" aria-label="Sample contact details">
          <div><span>Status</span><strong>Intervened</strong></div>
          <div><span>Intervened By</span><strong>Rishabh Khanna</strong></div>
          <div><span>Last Active</span><strong>17/10/2026, 12:16 pm</strong></div>
          <div><span>Template Messages</span><strong>0</strong></div>
          <div><span>Session Messages</span><strong>8</strong></div>
          <div><span>Unresolved Queries</span><strong>0</strong></div>
          <div><span>Source</span><strong>ORGANIC</strong></div>
          <div><span>First Message</span><strong>.....</strong></div>
          <div><span>WA Conversation</span><strong>Inactive</strong></div>
          <div><span>MAU Status</span><strong>Active</strong></div>
          <div><span>Incoming</span><strong>Allowed</strong></div>
          <div className="whatsapp-contact-opted-in"><span>Opted In</span><span className="whatsapp-opt-in-switch" role="img" aria-label="Opted in"><i /></span></div>
        </div></div> : <div className="whatsapp-contact-empty"><span className="whatsapp-contact-empty-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/></svg></span><strong>{activeTab === "Media & docs" ? "No shared media" : activeTab === "Payments" ? "No payments yet" : activeTab === "Leads" ? "No linked leads" : activeTab === "Campaigns" ? "No campaign activity" : activeTab === "Attributes" ? "No attributes added" : activeTab === "Tags" ? "No tags added" : activeTab === "Notes" ? "No notes yet" : activeTab === "Lead Stage" ? "No lead stage linked" : activeTab === "Ecomm+ Orders" ? "No ecommerce orders" : activeTab === "Customer Journey" ? "No journey activity" : `No ${activeTab.toLowerCase()} data`}</strong><p>{emptyCopy[activeTab]}</p><small>Sample preview · no customer data connected</small></div>}
        <footer><button type="button" onClick={onClose}>Done</button></footer>
      </div>
    </section>
  </div>;
}

const messageAnalyticsMetrics = ["Messages Sent", "Messages Seen", "Button Clicks", "Replies", "Failed Messages", "Chats Assigned to Agents", "Unassigned Chats"];
const automationAnalyticsMetrics = ["Out of Office Message", "Welcome Message", "Delayed Message", "Workflow Conversations", "Custom Auto Replies"];
const analyticsSummaryMetrics = [...messageAnalyticsMetrics, ...automationAnalyticsMetrics];
const analyticsUnavailable = "—";

function WhatsAppAnalyticsFilters() {
  const [filters, setFilters] = useState({ Events: "All events", Tags: "All tags", Period: "Last 7 days" });
  const [openFilter, setOpenFilter] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState("");
  const filtersRef = useRef<HTMLDivElement>(null);
  const options: Record<keyof typeof filters, string[]> = {
    Events: ["All events", "Sent", "Seen", "Button clicked", "Replied", "Failed", "Assigned to agent"],
    Tags: ["All tags", "Tagged", "Untagged"],
    Period: ["Last 7 days", "Last 30 days", "Last 90 days"],
  };

  useEffect(() => {
    if (!openFilter) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !filtersRef.current?.contains(event.target)) setOpenFilter(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenFilter(null); };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openFilter]);

  const exportCsv = () => {
    const rows: (string | number)[][] = [
      ["Conversation Analytics export"],
      ["Event filter", filters.Events], ["Tag filter", filters.Tags], ["Date range", filters.Period],
      ["Metric", "Value"],
      ...messageAnalyticsMetrics.map(label => [label, "Unavailable"]),
      ...automationAnalyticsMetrics.map(label => [label, "Unavailable"]),
      ["Note", "Analytics source is not connected; values are unavailable."],
    ];
    const csv = `\uFEFF${rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `conversation-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExportNotice("Analytics CSV downloaded. Metrics are marked unavailable until analytics is connected.");
  };

  return <div className="whatsapp-filter-bar whatsapp-analytics-filters" ref={filtersRef}>
    {(["Events", "Tags", "Period"] as const).map(key => <div className="whatsapp-analytics-filter" key={key}>
      <button type="button" aria-haspopup="menu" aria-expanded={openFilter === key} onClick={() => setOpenFilter(current => current === key ? null : key)}>{key === "Period" ? filters.Period : key === "Events" ? filters.Events : filters.Tags}<span aria-hidden="true">⌄</span></button>
      {openFilter === key && <div className="whatsapp-analytics-menu" role="menu" aria-label={`${key} filter`}>{options[key].map(option => <button type="button" role="menuitemradio" aria-checked={filters[key] === option} className={filters[key] === option ? "selected" : ""} key={option} onClick={() => { setFilters(current => ({ ...current, [key]: option })); setOpenFilter(null); setExportNotice(""); }}>{option}<span aria-hidden="true">{filters[key] === option ? "✓" : ""}</span></button>)}</div>}
    </div>)}
    <button type="button" className="whatsapp-analytics-export" onClick={exportCsv}>Export data <span aria-hidden="true">↗</span></button>
    {exportNotice && <span className="whatsapp-analytics-export-notice" role="status">{exportNotice}</span>}
  </div>;
}

function WhatsAppAnalyticsSummary() {
  return <section className="whatsapp-analytics-summary" aria-label="Message analytics summary">
    <header><div><small>MESSAGE OVERVIEW</small><p>Key totals match the charts below.</p></div><span>Awaiting analytics data</span></header>
    <div className="whatsapp-analytics-summary-grid">{analyticsSummaryMetrics.map(label => <article key={label}><span>{label}</span><strong>{analyticsUnavailable}</strong></article>)}</div>
  </section>;
}

type AnalyticsChartType = "Line" | "Bar" | "Donut";

function WhatsAppAnalyticsGraph({ eyebrow, title, labels, defaultType = "Bar" }: { eyebrow: string; title: string; labels: string[]; defaultType?: AnalyticsChartType }) {
  const [chartType, setChartType] = useState<AnalyticsChartType>(defaultType);
  const chartLabel = `${title} ${chartType.toLowerCase()} chart; no analytics data yet`;

  return <section className="whatsapp-analytics-chart-card">
    <header><div><small>{eyebrow}</small><h2>{title}</h2></div><div className="whatsapp-chart-type-switch" role="group" aria-label={`${title} chart type`}>
      {(["Line", "Bar", "Donut"] as const).map(type => <button type="button" key={type} className={chartType === type ? "selected" : ""} aria-pressed={chartType === type} onClick={() => setChartType(type)}>{type}</button>)}
    </div></header>
    {chartType === "Line" && <>
      <div className="whatsapp-line-chart" role="img" aria-label={chartLabel}>
        <svg viewBox="0 0 560 220" preserveAspectRatio="none" aria-hidden="true"><path d="M44 20H550M44 60H550M44 100H550M44 140H550M44 180H550M44 20V180M128 20V180M212 20V180M296 20V180M380 20V180M464 20V180M550 20V180" /></svg>
        <div><strong>No data yet</strong><span>Chart data will appear when analytics is connected.</span></div>
      </div>
      <div className="whatsapp-line-legend">{labels.map((label, index) => <span key={label}><i className={index === 1 ? "seen" : index === 2 ? "clicked" : index === 3 ? "replied" : index === 4 ? "failed" : "sent"}/>{label}</span>)}</div>
    </>}
    {chartType === "Bar" && <>
      <div className="whatsapp-event-bars" role="img" aria-label={chartLabel}>
        {labels.map((label, index) => <div className={`whatsapp-event-column event-${index % 5}`} key={label}><strong>—</strong><i><b /></i><span>{label}</span></div>)}
      </div>
      <p className="whatsapp-chart-no-data">No data yet · counts appear when analytics is connected.</p>
    </>}
    {chartType === "Donut" && <div className="whatsapp-donut-layout">
      <div className="whatsapp-donut-chart" role="img" aria-label={chartLabel}><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="57" /></svg><span>—</span></div>
      <div className="whatsapp-chart-legend">{labels.slice(0, 5).map((label, index) => <div key={label}><i className={index === 1 ? "resolved" : "responded"}/><span>{label}</span><b>—</b></div>)}<small>No data yet · counts appear when analytics is connected.</small></div>
    </div>}
  </section>;
}

function WhatsAppAnalyticsCharts() {
  const messageEvents = ["Sent", "Seen", "Button clicks", "Replies", "Failed"];
  const assignmentEvents = ["Assigned to agents", "Unassigned"];
  return <div className="whatsapp-analytics-chart-grid">
    <WhatsAppAnalyticsGraph eyebrow="MESSAGE ACTIVITY" title="Message activity over time" labels={messageEvents} defaultType="Line" />
    <WhatsAppAnalyticsGraph eyebrow="TEAM WORKLOAD" title="Chat assignment" labels={assignmentEvents} defaultType="Donut" />
    <WhatsAppAnalyticsGraph eyebrow="AUTOMATION" title="Automation messages sent" labels={automationAnalyticsMetrics} />
  </div>;
}

function WhatsAppOnboardingSteps() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [gst, setGst] = useState("");
  const [document, setDocument] = useState<File | null>(null);
  const [method, setMethod] = useState<"GST" | "MSME">("GST");
  const stages = ["GST Details", "Communication", "Verify OTP", "Done"];
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return <><button type="button" className="whatsapp-kyc-launch" onClick={() => { setStep(0); setOpen(true); }}>Fill in your KYC details <span>↗</span></button>
    {open && <div className="whatsapp-kyc-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section className="whatsapp-kyc-dialog whatsapp-kyc-wizard" role="dialog" aria-modal="true" aria-labelledby="whatsapp-kyc-title">
        <header><div><h2 id="whatsapp-kyc-title">{step === 0 ? "Fill in your KYC details" : step === 1 ? "Contact Selection" : step === 2 ? "Verify OTP" : "Verification status"}</h2><p>{step === 0 ? "Start KYC with GST or verify via MSME or other documents." : "Complete each step using your verified business information."}</p></div><button type="button" aria-label="Close KYC" onClick={() => setOpen(false)}>×</button></header>
        <div className="whatsapp-kyc-stages" aria-label="KYC steps">{stages.map((label, index) => <div className={index === step ? "active" : ""} key={label}><span>{index + 1}</span><small>{label}</small></div>)}</div>
        {step === 0 && <div className="whatsapp-kyc-screen"><div className="whatsapp-kyc-form-row"><label htmlFor="whatsapp-gst-number">Enter your {method === "GST" ? "GST Number" : "MSME Number"} <em>*</em></label><input id="whatsapp-gst-number" value={gst} onChange={event => setGst(event.target.value.toUpperCase())} placeholder={method === "GST" ? "GST NUMBER" : "MSME NUMBER"} maxLength={method === "GST" ? 15 : 30} /></div><label className="whatsapp-kyc-document">Upload {method} document <em>*</em><input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={event => setDocument(event.target.files?.[0] ?? null)} /><span className="whatsapp-kyc-dropzone"><span>☁</span><strong>{document?.name ?? "Click to Upload or drag and drop"}</strong></span></label><div className="whatsapp-kyc-alternative">Don’t have GST? Try alternative verification methods instead.<button type="button" onClick={() => { setMethod(method === "GST" ? "MSME" : "GST"); setGst(""); setDocument(null); }}>{method === "GST" ? "MSME" : "GST"}</button></div><p className="whatsapp-kyc-unavailable">AXEVIO cannot verify these details yet because a live KYC provider is not connected.</p></div>}
        {step === 1 && <div className="whatsapp-kyc-screen"><p>Please select a contact linked to your verified {method} profile for OTP verification.</p><div className="whatsapp-kyc-unavailable">No verified contact data is available. Contact selection and OTP sending require a connected verification provider.</div><button type="button" className="whatsapp-kyc-inline-back" onClick={() => setStep(0)}>← Go Back</button></div>}
        {step === 2 && <div className="whatsapp-kyc-screen"><p>Enter the OTP sent to your verified contact.</p><div className="whatsapp-kyc-unavailable">OTP verification is unavailable until a provider sends a real OTP.</div></div>}
        {step === 3 && <div className="whatsapp-kyc-screen"><p>Verification status will appear here after the provider confirms the result.</p><div className="whatsapp-kyc-unavailable">No verification result is available.</div></div>}
        <footer className="whatsapp-kyc-wizard-actions"><button type="button" onClick={() => step === 0 ? setOpen(false) : setStep(step - 1)}>{step === 0 ? "Cancel" : "Back"}</button><button type="button" disabled={step === 0 && (!gst || !document)} onClick={() => step === 3 ? setOpen(false) : setStep(step + 1)}>{step === 0 ? "Next" : step === 1 ? "Preview OTP" : step === 2 ? "View status" : "Close"}</button></footer>
      </section>
    </div>}
  </>;
}

function WhatsAppTable({ columns, rows = [] }: { columns: string[]; rows?: string[][] }) {
  return <div className="whatsapp-table"><div className="whatsapp-table-row whatsapp-table-head">{columns.map((column) => <span key={column}>{column}</span>)}</div>{rows.length ? rows.map((row, index) => <div className="whatsapp-table-row" key={index}>{row.map((cell, cellIndex) => <span key={cellIndex}>{cell}</span>)}</div>) : <WhatsAppEmptyState title="No results found" text="Data will appear here once your WhatsApp activity begins." />}</div>;
}

function WhatsAppCampaignsView() {
  const tabs = ["One Time Campaigns", "Ongoing Campaigns", "API Campaigns"] as const;
  const filters = {
    Status: ["All statuses", "Draft", "Scheduled", "Live", "Paused", "Completed", "Failed"],
    Category: ["All categories", "Marketing", "Utility", "Authentication"],
    "Created by": ["Anyone", "Me", "Team members"],
    "Date set live": ["Any time", "Today", "Last 7 days", "Last 30 days", "Custom range"],
  } as const;
  type CampaignFilter = keyof typeof filters;
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);
  const [openFilter, setOpenFilter] = useState<CampaignFilter | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const [selectedFilters, setSelectedFilters] = useState<Record<CampaignFilter, string>>({
    Status: "All statuses", Category: "All categories", "Created by": "Anyone", "Date set live": "Any time",
  });
  useEffect(() => {
    if (!openFilter) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && !filtersRef.current?.contains(event.target)) setOpenFilter(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenFilter(null); };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openFilter]);
  const campaignColumns = activeTab === "API Campaigns"
    ? ["Campaign name", "Status", "Category", "API source", "Date set live"]
    : ["Campaign name", "Status", "Category", "Created by", "Date set live"];

  return <>
    <div className="whatsapp-campaign-actions"><button type="button" className="whatsapp-campaign-new-button">＋ New Campaign</button></div>
    <div className="whatsapp-campaign-tabs" role="tablist" aria-label="Campaign type">
      {tabs.map(tab => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "selected" : ""} onClick={() => { setActiveTab(tab); setOpenFilter(null); }}>{tab}</button>)}
    </div>
    <div className="whatsapp-campaign-filters" aria-label="Campaign filters" ref={filtersRef}>
      {(Object.keys(filters) as CampaignFilter[]).map(filter => <div className="whatsapp-campaign-filter" key={filter}>
        <button type="button" aria-haspopup="listbox" aria-expanded={openFilter === filter} onClick={() => setOpenFilter(current => current === filter ? null : filter)}>{selectedFilters[filter]}<span aria-hidden="true">⌄</span></button>
        {openFilter === filter && <div className="whatsapp-campaign-filter-menu" role="listbox" aria-label={filter}>
          {filters[filter].map(option => <button type="button" role="option" aria-selected={selectedFilters[filter] === option} className={selectedFilters[filter] === option ? "selected" : ""} key={option} onClick={() => { setSelectedFilters(current => ({ ...current, [filter]: option })); setOpenFilter(null); }}>{option}{selectedFilters[filter] === option && <span aria-hidden="true">✓</span>}</button>)}
        </div>}
      </div>)}
    </div>
    <WhatsAppTable columns={campaignColumns} />
  </>;
}

export function WhatsAppPage({ page }: { page: string }) {
  const [sampleChatOpen, setSampleChatOpen] = useState(true);
  const [sampleProfileOpen, setSampleProfileOpen] = useState(false);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  switch (page) {
    case "Account":
      return <WhatsAppAccountOverview />;
    case "Inbox":
      return <WhatsAppPageFrame title="Inbox" subtitle="Manage customer conversations and keep your team in sync." hideHeading>
        <div className={`whatsapp-inbox-layout whatsapp-inbox-full ${mobileChatOpen ? "mobile-chat-open" : ""}`}>
          <section className="whatsapp-inbox-list">
            <div className="whatsapp-inbox-list-heading"><strong>Open Chats</strong><span>{sampleChatOpen ? "1" : "0"}</span></div>
            <div className="whatsapp-inbox-toolbar whatsapp-inbox-list-filters">{["All", "Unread", "Replied", "Failed", "Not Seen", "Assigned"].map((label, index) => <button key={label} className={index === 0 ? "selected" : ""}>{label}</button>)}</div>
            <div className="whatsapp-inbox-search">⌕ <span>Search conversations</span></div>
            {sampleChatOpen ? <button className="whatsapp-sample-chat" type="button" onClick={() => setMobileChatOpen(true)}><span className="whatsapp-sample-avatar">S</span><span className="whatsapp-sample-chat-copy"><strong>Sample Customer <small>PREVIEW</small></strong><span>Hi! I’d like to know more about your service.</span></span><time>10:42</time></button> : <div className="whatsapp-inbox-list-empty"><div>＋</div><strong>No Chats Found</strong><span>Try adjusting your filters to see more conversations.</span></div>}
          </section>
          <section className="whatsapp-conversation-empty whatsapp-sample-conversation">
            <header>
              <button type="button" className="whatsapp-mobile-chat-back" onClick={() => setMobileChatOpen(false)} aria-label="Back to chats"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6M9 12h12" /></svg></button>
              <button type="button" className="whatsapp-sample-contact-trigger" onClick={() => setSampleProfileOpen(true)} aria-label="Open Sample Customer profile"><span className="whatsapp-sample-avatar">S</span><span><strong>Sample Customer</strong><small>Preview conversation · sample data</small></span></button>
              <div className="whatsapp-sample-actions"><WhatsAppSampleWindowIndicator/><button type="button" aria-label="Tag conversation" title="Tag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4h9l8.6 8.6a.6.6 0 0 1 0 .8Z"/><circle cx="8" cy="8" r="1"/></svg><span>Tag</span></button><button type="button" aria-label="Assign conversation" title="Assign"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1M19 8v6m-3-3h6"/></svg><span>Assign</span></button></div>
            </header>
            <div className="whatsapp-sample-banner">Sample preview only · This is not a real customer chat.</div>
            <div className="whatsapp-sample-messages"><span className="whatsapp-sample-time">Today</span><p className="incoming">Hi! I’d like to know more about your service.<time>10:42</time></p><p className="outgoing">Hello! Thanks for reaching out. How can we help you today?<time>10:43</time></p><p className="incoming">Could you share some more details?<time>10:44</time></p></div>
            <div className="whatsapp-sample-reply"><span>Type a message</span><button type="button" disabled>Send</button></div>
          </section>
        </div>
        {sampleProfileOpen && <WhatsAppSampleContactProfile onClose={() => setSampleProfileOpen(false)} />}
      </WhatsAppPageFrame>;
    case "Chat Analytics":
      return <WhatsAppPageFrame title="Conversation Analytics" subtitle="Find out if customers are getting timely responses and their issues resolved quickly." hideHeading><WhatsAppAnalyticsFilters /><WhatsAppAnalyticsSummary /><WhatsAppAnalyticsCharts /></WhatsAppPageFrame>;
    case "Chat Assignment":
      return <WhatsAppPageFrame title="Chat Assignment" subtitle="Control how incoming conversations are routed to your agents.">
        <WhatsAppAssignmentSettings />
      </WhatsAppPageFrame>;
    case "Campaigns":
      return <WhatsAppPageFrame title="Campaigns" subtitle="Create and manage WhatsApp broadcasts and trigger-based messages." hideHeading><WhatsAppCampaignsView /></WhatsAppPageFrame>;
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
  const router = useRouter();
  useEffect(() => { router.replace("/dashboard/home"); }, [router]);
  return <main className="workspace-page" aria-busy="true" />;
}
