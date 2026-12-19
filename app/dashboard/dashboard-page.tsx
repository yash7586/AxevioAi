"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import WhatsAppAccountOverview from "./whatsapp/account-overview";
import "./whatsapp/inbox-filters.css";

function placeWhatsAppDropdown(menu: HTMLElement, button: HTMLButtonElement, width: number) {
  const buttonRect = button.getBoundingClientRect();
  const workspace = document.querySelector<HTMLElement>(".workspace-main.is-whatsapp-open");
  const bounds = workspace?.getBoundingClientRect();
  const minLeft = Math.max(8, (bounds?.left ?? 0) + 8);
  const maxLeft = Math.max(minLeft, (bounds?.right ?? window.innerWidth) - width - 8);
  menu.style.top = `${buttonRect.bottom + 6}px`;
  menu.style.left = `${Math.min(Math.max(minLeft, buttonRect.left), maxLeft)}px`;
}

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
  { label: "Marketing", items: [["campaigns", "Campaigns"], ["segments", "Segments"], ["contact-lists", "Lists"], ["campaign-reports", "Campaign Reports"]] },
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
    "contact-lists": <><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></>,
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

function WhatsAppPageFrame({ title, subtitle, action, actionClassName = "", onAction, actionMenu, hideHeading = false, children }: { title: string; subtitle: string; action?: string; actionClassName?: string; onAction?: () => void; actionMenu?: React.ReactNode; hideHeading?: boolean; children: React.ReactNode }) {
  return <div className="whatsapp-page-content">
    {!hideHeading && <div className="whatsapp-page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action && <div className="whatsapp-page-action-wrap"><button type="button" onClick={onAction} className={`whatsapp-outline-action ${actionClassName}`}>＋ {action}</button>{actionMenu}</div>}</div>}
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

function WhatsAppEmptyState({ title, text, action, actionClassName = "", onAction }: { title: string; text: string; action?: string; actionClassName?: string; onAction?: () => void }) {
  return <div className="whatsapp-empty"><div className="whatsapp-empty-mark">＋</div><h2>{title}</h2><p>{text}</p>{action && <button type="button" onClick={onAction} className={`whatsapp-primary-action ${actionClassName}`}>{action}</button>}</div>;
}

type SegmentTagRule = { mode: "has" | "not has"; tag: string };
type SegmentField = "tags" | "createdDate" | "lastSeen" | "optedIn" | "blocked" | "segment" | "list" | "requested" | "intervened" | "leadStage" | "mauStatus" | "conversationStatus" | "name" | "mobileNumber" | "source" | "firstMessage" | "campaigns" | "closed" | "intervenedByAgent" | "city" | "state" | "last_product_purchased";
type SegmentFilter = { field: SegmentField; mode: "has" | "not has"; value: string };
type SavedSegment = { id: string; name: string; rule?: SegmentTagRule; rules?: SegmentFilter[]; count: number };
type SavedContactList = { id: string; name: string; description: string; contactIds: string[]; contactCount?: number; source?: "contacts" | "csv" };
const segmentContacts = [
  { name: "Shreeji Enterprises", optedIn: true, blocked: false, tags: ["17_Oct_HindiDemo", "Customers"] },
  { name: "Asha Rao", optedIn: true, blocked: false, tags: ["Customers"] },
  { name: "Vikram S", optedIn: true, blocked: false, tags: ["17_Oct_HindiDemo"] },
  { name: "Nandini D", optedIn: true, blocked: false, tags: [] },
];
const segmentStorageKey = "axevio-whatsapp-segments";
const contactListStorageKey = "axevio-contact-lists";

function persistContactLists(lists: SavedContactList[]) {
  try { window.localStorage.setItem(contactListStorageKey, JSON.stringify(lists)); } catch { /* keep the UI usable when storage is unavailable */ }
}

const referenceContactRows = [
  { name: "Asha Rao", mobile: "xxxxxxxx3390", tags: "Customers", source: "WhatsApp", leadStage: "Qualified", status: "Active", state: "Karnataka", intervenedBy: "Yash Raj", lastActive: "Today", createdAt: "18 Dec 2026", firstMessage: "Hi, I need pricing", incoming: "Yes", optedIn: "Yes", mauStatus: "Active", conversationStatus: "Open", interest: "High" },
  { name: "Vikram S", mobile: "xxxxxxxx4172", tags: "17_Oct_HindiDemo", source: "Import", leadStage: "New", status: "Active", state: "Maharashtra", intervenedBy: "—", lastActive: "Yesterday", createdAt: "17 Dec 2026", firstMessage: "Can you share details?", incoming: "Yes", optedIn: "Yes", mauStatus: "Active", conversationStatus: "Open", interest: "Medium" },
  { name: "Nandini D", mobile: "xxxxxxxx5628", tags: "Customers", source: "Campaign", leadStage: "Won", status: "Active", state: "Delhi", intervenedBy: "Meera S", lastActive: "16 Dec 2026", createdAt: "15 Dec 2026", firstMessage: "Thanks for the update", incoming: "No", optedIn: "Yes", mauStatus: "Active", conversationStatus: "Closed", interest: "Low" },
] as const;

function ColumnResizeIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14M6 7l-3 3 3 3M14 7l3 3-3 3" /></svg>;
}

function FilterIcon() {
  return <svg className="contacts-reference-filter-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 3h16l-6 7v5l-4 2v-7z" /></svg>;
}

type ContactFilter = { field: string; label: string; mode: "has" | "not has"; value: string };
const contactFilterOptions = [
  ["name", "Name", ["Asha Rao", "Vikram S", "Nandini D"]],
  ["mobile", "Mobile Number", ["Starts with", "Contains"]],
  ["tags", "Tags", ["Customers", "17_Oct_HindiDemo"]],
  ["source", "Source", ["WhatsApp", "Import", "Campaign"]],
  ["leadStage", "Lead Stage", ["New", "Qualified", "Won"]],
  ["status", "Status", ["Active", "Inactive"]],
  ["state", "State", ["Karnataka", "Maharashtra", "Delhi"]],
  ["incoming", "Incoming", ["Yes", "No"]],
  ["optedIn", "Opted In", ["Yes", "No"]],
  ["blocked", "Blocked", ["Yes", "No"]],
  ["mauStatus", "MAU Status", ["Active", "Inactive"]],
  ["conversationStatus", "WA Conversation Status", ["Open", "Closed"]],
  ["interest", "$interest", ["High", "Medium", "Low"]],
] as const;

export function ContactDirectory() {
  const columns = ["Name", "Mobile Number", "Tags", "Source", "Lead Stage", "Status", "State", "Intervened By", "Last Active", "Created At", "First Message", "Incoming", "Opted In", "MAU Status", "WA Conversation Status", "$interest"];
  const initialColumnWidths = [68, 120, 172, 112, 120, 140, 96, 106, 130, 134, 136, 142, 88, 88, 130, 168, 106];
  const [columnWidths, setColumnWidths] = useState(initialColumnWidths);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterPickerOpen, setFilterPickerOpen] = useState(false);
  const [contactFilters, setContactFilters] = useState<ContactFilter[]>([
    { field: "optedIn", label: "Opted In", mode: "has", value: "Yes" },
    { field: "blocked", label: "Blocked", mode: "has", value: "No" },
  ]);
  const [draftFilter, setDraftFilter] = useState<ContactFilter | null>(null);
  const [filterSearch, setFilterSearch] = useState("");
  const [filterValueOpen, setFilterValueOpen] = useState(false);
  const contactsToolbarRef = useRef<HTMLDivElement>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [openContactMenu, setOpenContactMenu] = useState<"import" | "actions" | null>(null);
  const gridTemplateColumns = columnWidths.map(width => `${width}px`).join(" ");
  const tableWidth = columnWidths.reduce((total, width) => total + width, 0);
  const selectedFilterOption = contactFilterOptions.find(([field]) => field === draftFilter?.field);
  const filteredContactFilterOptions = contactFilterOptions.filter(([, label]) => label.toLowerCase().includes(filterSearch.toLowerCase()));
  const startColumnResize = (event: React.PointerEvent, index: number) => {
    event.preventDefault();
    event.stopPropagation();
    const startX = event.clientX;
    const startWidth = columnWidths[index];
    const move = (moveEvent: PointerEvent) => {
      const nextWidth = Math.max(index === 0 ? 48 : 72, startWidth + moveEvent.clientX - startX);
      setColumnWidths(current => current[index] === nextWidth ? current : current.map((width, currentIndex) => currentIndex === index ? nextWidth : width));
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop, { once: true });
  };
  const chooseContactFilter = (field: string, label: string, values: readonly string[]) => {
    setDraftFilter({ field, label, mode: "has", value: values[0] });
    setFilterPickerOpen(false);
    setFilterValueOpen(false);
    setFilterSearch("");
  };
  const saveContactFilter = () => {
    if (!draftFilter?.value) return;
    setContactFilters(current => [...current.filter(filter => filter.field !== draftFilter.field), draftFilter]);
    setDraftFilter(null);
    setFilterOpen(true);
  };
  const removeContactFilter = (field: string) => {
    setContactFilters(current => current.filter(filter => filter.field !== field));
    setDraftFilter(current => current?.field === field ? null : current);
    setFilterValueOpen(false);
  };
  useEffect(() => {
    const closeMenus = (event: PointerEvent) => {
      if (!contactsToolbarRef.current?.contains(event.target as Node)) setOpenContactMenu(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpenContactMenu(null); setContactModalOpen(false); }
    };
    document.addEventListener("pointerdown", closeMenus);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("pointerdown", closeMenus); document.removeEventListener("keydown", closeOnEscape); };
  }, []);
  return <div className="contacts-directory contacts-directory-reference">
    <div className="contacts-reference-toolbar" ref={contactsToolbarRef}>
      <label className="contacts-reference-search"><span aria-hidden="true">⌕</span><input aria-label="Search contacts" placeholder="Search name or mobile number" /></label>
      <div className="contacts-reference-filter-wrap">
        <button type="button" className={`contacts-reference-filter${filterOpen ? " is-open" : ""}`} onClick={() => { setFilterOpen(open => !open); setFilterPickerOpen(false); }}><FilterIcon /> Filter</button>
      </div>
      <span className="contacts-reference-resize-hint">Drag column edges to resize</span>
      <div className="contacts-reference-actions">
        <button type="button" className="contacts-reference-muted" disabled>BROADCAST</button>
        <button type="button" onClick={() => { setOpenContactMenu(null); setContactModalOpen(true); }}>＋ Add Contact</button>
        <div className="contacts-reference-menu-wrap"><button type="button" aria-expanded={openContactMenu === "import"} onClick={() => setOpenContactMenu(menu => menu === "import" ? null : "import")}>Import <span>⌄</span></button>{openContactMenu === "import" && <div className="contacts-reference-action-menu"><button type="button">Import Contacts</button><button type="button">Import and Broadcast <b>NEW</b></button></div>}</div>
        <div className="contacts-reference-menu-wrap"><button type="button" aria-expanded={openContactMenu === "actions"} onClick={() => setOpenContactMenu(menu => menu === "actions" ? null : "actions")}>Actions <span>⌄</span></button>{openContactMenu === "actions" && <div className="contacts-reference-action-menu contacts-reference-actions-menu"><button type="button">Export</button><button type="button">Export History</button><button type="button">Import History</button><button type="button" className="is-disabled">Add to List</button><button type="button" className="is-disabled">Manage Tags</button><button type="button" className="is-disabled">Block &amp; Opt</button><button type="button" className="is-disabled">Edit Contact</button></div>}</div>
      </div>
    </div>
    {filterOpen && <div className="contacts-reference-filter-panel">
      <div className="contacts-reference-filter-chip-row">{contactFilters.map((filter, index) => <span className="contacts-reference-filter-chip-group" key={filter.field}>{index > 0 && <em>and</em>}<span className="contacts-reference-filter-chip"><button type="button" className="contacts-reference-filter-chip-main" onClick={() => setDraftFilter(filter)}><span className={`contacts-reference-filter-chip-icon ${filter.field === "blocked" ? "is-blocked" : ""}`}>{filter.field === "blocked" ? "⊘" : "◉"}</span>{filter.label} {filter.mode} {filter.value}</button><button type="button" className="contacts-reference-filter-chip-remove" aria-label={`Remove ${filter.label} filter`} onClick={() => removeContactFilter(filter.field)}>×</button></span></span>)}</div>
      <div className="contacts-reference-filter-panel-controls">
        <div className="contacts-reference-add-filter-wrap"><button type="button" className="contacts-reference-add-filter" onClick={() => setFilterPickerOpen(open => !open)}>＋ Add filter</button>{filterPickerOpen && <div className="contacts-reference-filter-picker"><input value={filterSearch} onChange={event => setFilterSearch(event.target.value)} placeholder="Search fields..." autoFocus />{filteredContactFilterOptions.map(([field, label, values]) => <button type="button" key={field} onClick={() => chooseContactFilter(field, label, values)}>{label}</button>)}</div>}{draftFilter && selectedFilterOption && <div className="contacts-reference-filter-editor"><label><input type="radio" checked={draftFilter.mode === "has"} onChange={() => setDraftFilter(current => current ? { ...current, mode: "has" } : current)} /> has</label><label><input type="radio" checked={draftFilter.mode === "not has"} onChange={() => setDraftFilter(current => current ? { ...current, mode: "not has" } : current)} /> not has</label><div className="contacts-reference-filter-value-picker"><button type="button" className="contacts-reference-filter-value-trigger" onClick={() => setFilterValueOpen(open => !open)}>{draftFilter.value}<span>⌄</span></button>{filterValueOpen && <div className="contacts-reference-filter-value-menu">{selectedFilterOption[2].map(value => <button type="button" className={draftFilter.value === value ? "selected" : ""} key={value} onClick={() => { setDraftFilter(current => current ? { ...current, value } : current); setFilterValueOpen(false); }}>{value}{draftFilter.value === value && <span>✓</span>}</button>)}</div>}</div><button type="button" onClick={saveContactFilter}>Done</button></div>}</div>
        <div className="contacts-reference-filter-actions"><button type="button" className="contacts-reference-apply-filter" onClick={() => setFilterOpen(false)}>Apply Filters</button><button type="button" className="contacts-reference-discard-filter" onClick={() => { setContactFilters([]); setDraftFilter(null); setFilterPickerOpen(false); setFilterOpen(false); }}>Discard</button></div>
      </div>
    </div>}
    <div className="contacts-reference-table" role="table" aria-label="Contacts">
      <div className="contacts-reference-head" role="row" style={{ gridTemplateColumns, width: tableWidth }}><span className="contacts-reference-check"><input type="checkbox" aria-label="Select all contacts" /><button type="button" className="contacts-reference-column-resizer" aria-label="Resize selection column" onPointerDown={event => startColumnResize(event, 0)}><ColumnResizeIcon /></button></span>{columns.map((column, index) => <span key={column}>{column}<button type="button" className="contacts-reference-column-resizer" aria-label={`Resize ${column} column`} onPointerDown={event => startColumnResize(event, index + 1)}><ColumnResizeIcon /></button></span>)}</div>
      {referenceContactRows.map(contact => <div className="contacts-reference-data-row" role="row" key={contact.mobile} style={{ gridTemplateColumns, width: tableWidth }}><span><input type="checkbox" aria-label={`Select ${contact.name}`} /></span>{[contact.name, contact.mobile, contact.tags, contact.source, contact.leadStage, contact.status, contact.state, contact.intervenedBy, contact.lastActive, contact.createdAt, contact.firstMessage, contact.incoming, contact.optedIn, contact.mauStatus, contact.conversationStatus, contact.interest].map((value, index) => index === 0 ? <strong key={`${contact.mobile}-${index}`}>{value}</strong> : <span key={`${contact.mobile}-${index}`}>{value}</span>)}</div>)}
    </div>
    <div className="contacts-reference-pagination"><button type="button" aria-label="Previous page">‹</button><span>1-0 of 0</span><span>25 per page⌄</span><button type="button" aria-label="Next page">›</button></div>
    {contactModalOpen && <div className="contacts-reference-modal-backdrop" role="presentation" onClick={() => setContactModalOpen(false)}><form className="contacts-reference-contact-modal" onSubmit={event => { event.preventDefault(); setContactModalOpen(false); }} onClick={event => event.stopPropagation()}><header><h2>Create Contact</h2><button type="button" aria-label="Close create contact" onClick={() => setContactModalOpen(false)}>×</button></header><div className="contacts-reference-contact-form"><div className="contacts-reference-contact-row"><label>Name <b>*</b></label><input placeholder="User Name" required /></div><div className="contacts-reference-contact-row"><label>Mobile Number <b>*</b></label><div className="contacts-reference-phone-fields"><select defaultValue="India"><option>India</option><option>United States</option><option>United Kingdom</option></select><input placeholder="WhatsApp Number" inputMode="numeric" required /></div></div><div className="contacts-reference-contact-row"><label>Tags</label><select defaultValue=""><option value="">Select Tags</option><option>Customers</option><option>17_Oct_HindiDemo</option></select></div><div className="contacts-reference-contact-row"><label>Source</label><input placeholder="Source" /></div><div className="contacts-reference-contact-row"><label>Add to List</label><select defaultValue=""><option value="">Select a list (optional)</option><option>Customers</option><option>Leads</option></select></div><h3>Attributes:</h3><div className="contacts-reference-contact-row"><label>interest</label><input placeholder="Enter Value" /></div></div><footer><button type="submit">Add Contact</button></footer></form></div>}
  </div>;
}

function SegmentFilterIcon({ field }: { field: SegmentField }) {
  const common = { className: "whatsapp-segment-filter-option-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (field === "tags") return <svg {...common}><path d="m20 13-7 7a2 2 0 0 1-3 0l-7-7V4h9l8 8a1 1 0 0 1 0 1Z" /><circle cx="8" cy="8" r="1" /></svg>;
  if (field === "createdDate" || field === "lastSeen") return <svg {...common}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h.1M12 14h.1M16 14h.1" /></svg>;
  if (field === "optedIn") return <svg {...common}><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M10 18h4" /></svg>;
  if (field === "blocked") return <svg {...common}><circle cx="12" cy="12" r="8" /><path d="m7 17 10-10" /></svg>;
  if (field === "segment") return <svg {...common}><path d="M4 5h16l-6 7v5l-4 2v-7z" /></svg>;
  if (field === "list") return <svg {...common}><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></svg>;
  if (field === "leadStage") return <svg {...common}><path d="m4 16 5-5 4 3 7-8" /><path d="M16 6h4v4" /></svg>;
  if (field === "mauStatus") return <svg {...common}><circle cx="8" cy="8" r="3" /><circle cx="16" cy="9" r="2.5" /><path d="M3.5 20c.5-3.5 2.4-5.5 5.5-5.5s5 2 5.5 5.5M14 15c2.8.2 4.6 1.7 5 4.5" /></svg>;
  if (field === "conversationStatus") return <svg {...common}><path d="M4 5h16v12H8l-4 3z" /></svg>;
  if (field === "campaigns") return <svg {...common}><path d="M4 14V9a2 2 0 0 1 2-2h3l9-4v17l-9-4H6a2 2 0 0 1-2-2Z" /><path d="M9 16l2 5h4" /></svg>;
  if (field === "source" || field === "firstMessage") return <svg {...common}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>;
  return <svg {...common}><circle cx="12" cy="8" r="3" /><path d="M5 20c.6-3.5 2.8-5.5 7-5.5s6.4 2 7 5.5" /></svg>;
}

function WhatsAppSegmentBuilder({ onClose, onSaved, initial }: { onClose: () => void; onSaved: (segment: SavedSegment) => void; initial?: SavedSegment }) {
  const tags = Array.from(new Set(segmentContacts.flatMap(contact => contact.tags))).sort();
  const filterOptions: Array<[SegmentField, string, string[]]> = [
    ["tags", "Tags", tags], ["createdDate", "Created Date", ["Today", "Last 7 days", "Last 30 days"]], ["lastSeen", "Last Seen", ["Today", "Last 7 days", "Last 30 days"]], ["optedIn", "Opted In", ["Yes", "No"]], ["blocked", "Blocked", ["Yes", "No"]], ["segment", "Segment", ["No segment", "Existing segment"]], ["list", "List", ["No list", "Existing list"]], ["requested", "Requested", ["Yes", "No"]], ["intervened", "Intervened", ["Yes", "No"]], ["leadStage", "Lead Stage", ["New", "Qualified", "Won"]], ["mauStatus", "MAU Status", ["Active", "Inactive"]], ["conversationStatus", "WhatsApp Conversation Status", ["Active", "Inactive", "Closed"]],
    ["name", "Name", ["Shreeji Enterprises", "Asha Rao", "Vikram S"]], ["mobileNumber", "Mobile Number", ["Starts with", "Contains"]], ["source", "Source", ["Organic", "Campaign", "Import"]], ["firstMessage", "First Message", ["Contains text", "Exists"]], ["campaigns", "Campaigns", ["October Hindi Demo", "Product Launch Broadcast"]], ["intervenedByAgent", "Intervened By Agent", ["Yes", "No"]], ["closed", "Closed", ["Yes", "No"]], ["city", "City", ["Mumbai", "Delhi", "Bengaluru"]], ["state", "State", ["Maharashtra", "Delhi", "Karnataka"]], ["last_product_purchased", "last_product_purchased", ["No purchase", "Premium plan", "Starter plan"]],
  ];
  const [name, setName] = useState(initial?.name ?? "");
  const [filters, setFilters] = useState<SegmentFilter[]>(initial?.rules ?? (initial?.rule ? [{ field: "optedIn", mode: "has", value: "Yes" }, { field: "blocked", mode: "has", value: "No" }, { field: "tags", mode: initial.rule.mode, value: initial.rule.tag }] : []));
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [isMobileSheet, setIsMobileSheet] = useState(false);
  const filterButtonRef = useRef<HTMLButtonElement>(null);
  const [filterMenuStyle, setFilterMenuStyle] = useState<React.CSSProperties>({});
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draftField, setDraftField] = useState<SegmentField | null>(null);
  const [draftMode, setDraftMode] = useState<SegmentFilter["mode"]>("has");
  const [draftValue, setDraftValue] = useState("");
  const [valueMenuOpen, setValueMenuOpen] = useState(false);
  const [valueSearch, setValueSearch] = useState("");
  const selectedOption = filterOptions.find(([field]) => field === draftField);
  const openAddFilter = () => {
    if (!filters.length) setFilters([{ field: "optedIn", mode: "has", value: "Yes" }, { field: "blocked", mode: "has", value: "No" }]);
    setFilterMenuOpen(open => !open); setEditingIndex(null); setDraftField(null); setDraftValue("");
  };
  useEffect(() => {
    if (!filterMenuOpen) { setFilterMenuStyle({}); return; }
    const updateFilterMenuPosition = () => {
      const button = filterButtonRef.current;
      if (!button || window.innerWidth > 800) return;
      const rect = button.getBoundingClientRect();
      setFilterMenuStyle({ position: "fixed", top: rect.bottom + 8, left: Math.max(16, rect.left), width: Math.min(260, window.innerWidth - 32), maxHeight: Math.max(180, window.innerHeight - rect.bottom - 24), overflowY: "auto", zIndex: 9999 });
    };
    updateFilterMenuPosition();
    window.addEventListener("resize", updateFilterMenuPosition);
    window.addEventListener("scroll", updateFilterMenuPosition, true);
    return () => { window.removeEventListener("resize", updateFilterMenuPosition); window.removeEventListener("scroll", updateFilterMenuPosition, true); };
  }, [filterMenuOpen]);
  useEffect(() => {
    if (window.innerWidth > 1200) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyWidth = document.body.style.width;
    const scrollY = window.scrollY;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    return () => { document.body.style.overflow = previousBodyOverflow; document.documentElement.style.overflow = previousDocumentOverflow; document.body.style.position = previousBodyPosition; document.body.style.top = previousBodyTop; document.body.style.width = previousBodyWidth; window.scrollTo(0, scrollY); };
  }, [true]);
  useEffect(() => {
    const updateViewport = () => setIsMobileSheet(window.innerWidth <= 1200);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);
  const chooseField = (field: SegmentField) => { const option = filterOptions.find(([item]) => item === field); setDraftField(field); setDraftMode("has"); setDraftValue(""); setValueSearch(""); setValueMenuOpen(false); setFilterMenuOpen(false); };
  const editFilter = (index: number) => { const filter = filters[index]; setEditingIndex(index); setDraftField(filter.field); setDraftMode(filter.mode); setDraftValue(filter.value); setValueSearch(""); setValueMenuOpen(false); setFilterMenuOpen(false); };
  const saveFilter = () => {
    if (!draftField || !draftValue) return;
    const next = { field: draftField, mode: draftMode, value: draftValue };
    setFilters(current => editingIndex === null ? [...current, next] : current.map((item, index) => index === editingIndex ? next : item));
    setDraftField(null); setDraftValue(""); setEditingIndex(null); setValueMenuOpen(false);
  };
  const fieldLabel = (field: SegmentField) => filterOptions.find(([item]) => item === field)?.[1] ?? field;
  const matches = (contact: typeof segmentContacts[number], filter: SegmentFilter) => {
    let actual = "";
    if (filter.field === "tags") actual = contact.tags.join("|");
    else if (filter.field === "optedIn") actual = contact.optedIn ? "Yes" : "No";
    else if (filter.field === "blocked") actual = contact.blocked ? "Yes" : "No";
    else if (filter.field === "createdDate" || filter.field === "lastSeen") actual = contact.name === "Nandini D" ? "Last 7 days" : "Last 30 days";
    else if (filter.field === "name") actual = contact.name;
    else actual = "No value";
    const found = actual.toLowerCase().includes(filter.value.toLowerCase());
    return filter.mode === "has" ? found : !found;
  };
  const matchingContacts = segmentContacts.filter(contact => filters.every(filter => matches(contact, filter)));
  const hasCompletedFilter = filters.some(filter => filter.field !== "optedIn" && filter.field !== "blocked");
  const save = () => {
    const trimmedName = name.trim();
    if (!trimmedName || !filters.length || filters.some(filter => !filter.value)) return;
    const tagRule = filters.find(filter => filter.field === "tags");
    const segment: SavedSegment = { id: initial?.id || `${Date.now()}`, name: trimmedName, rules: filters, rule: tagRule ? { mode: tagRule.mode, tag: tagRule.value } : undefined, count: matchingContacts.length };
    try { const stored = JSON.parse(window.localStorage.getItem(segmentStorageKey) || "[]") as SavedSegment[]; window.localStorage.setItem(segmentStorageKey, JSON.stringify([...stored, segment])); } catch { /* keep the builder usable when storage is unavailable */ }
    onSaved(segment);
  };
  return <section className={`whatsapp-segment-builder whatsapp-segment-builder-new${filterMenuOpen ? " is-filter-open" : ""}${isMobileSheet ? " is-mobile-sheet" : ""}`} aria-label="Create segment">
    <header><div><span className="whatsapp-segment-eyebrow">AUDIENCE SEGMENT</span><h2>Create New Segment</h2><p>Build a reusable audience from your WhatsApp contacts.</p></div><button type="button" className="whatsapp-segment-close" onClick={onClose} aria-label="Close segment builder">×</button></header>
    <label className="whatsapp-segment-name"><strong>Segment name</strong><input value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Hindi demo contacts" autoFocus /></label>
    <div className="whatsapp-segment-filter-area">
      <div className="whatsapp-segment-filter-chips">{filters.map((filter, index) => { const fixed = !initial && (filter.field === "optedIn" || filter.field === "blocked"); return <button type="button" disabled={fixed} aria-disabled={fixed} className={`whatsapp-segment-filter-chip${fixed ? " is-fixed" : ""}`} key={`${filter.field}-${index}`} onClick={() => { if (!fixed) editFilter(index); }}>{filter.field === "optedIn" ? <span className="whatsapp-segment-filter-status-icon">◉</span> : filter.field === "blocked" ? <span className="whatsapp-segment-filter-status-icon">⊘</span> : <svg className="whatsapp-segment-filter-tag-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m20 13-7 7a2 2 0 0 1-3 0l-7-7V4h9l8 8a1 1 0 0 1 0 1Z" /><circle cx="8" cy="8" r="1" /></svg>}<span className="whatsapp-segment-filter-chip-copy">{fieldLabel(filter.field)} {filter.mode} {filter.value}</span></button>; })}</div>
      <button ref={filterButtonRef} type="button" className="whatsapp-segment-add-filter" onClick={openAddFilter}>＋ Add filter</button>
      {filterMenuOpen && <div className="whatsapp-segment-filter-menu" style={filterMenuStyle}><input placeholder="Search filters..." onChange={event => { const query = event.target.value.toLowerCase(); const menu = event.currentTarget.parentElement; menu?.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach(button => { button.hidden = !button.dataset.filter?.includes(query); }); }} autoFocus /><small>QUICK FILTERS</small>{filterOptions.slice(0, 12).map(([field, label]) => <button type="button" data-filter={label.toLowerCase()} key={field} onClick={() => chooseField(field)}><SegmentFilterIcon field={field} /><span>{label}</span></button>)}<small>ATTRIBUTES</small>{filterOptions.slice(12).map(([field, label]) => <button type="button" data-filter={label.toLowerCase()} key={field} onClick={() => chooseField(field)}><SegmentFilterIcon field={field} /><span>{label}</span></button>)}</div>}
      {draftField && selectedOption && <div className="whatsapp-segment-filter-editor"><label className={draftMode === "has" ? "selected" : ""}><input type="radio" checked={draftMode === "has"} onChange={() => setDraftMode("has")} /> has</label><label className={draftMode === "not has" ? "selected" : ""}><input type="radio" checked={draftMode === "not has"} onChange={() => setDraftMode("not has")} /> not has</label><div className="whatsapp-segment-value-picker"><button type="button" className="whatsapp-segment-value-trigger" onClick={() => setValueMenuOpen(open => !open)}>{draftValue || "Select value..."}<span>⌄</span></button>{valueMenuOpen && <div className="whatsapp-segment-value-menu"><input value={valueSearch} onChange={event => setValueSearch(event.target.value)} placeholder="Search values..." autoFocus />{selectedOption[2].filter(value => value.toLowerCase().includes(valueSearch.toLowerCase())).map(value => <button type="button" className={draftValue === value ? "selected" : ""} key={value} onClick={() => { setDraftValue(value); setValueMenuOpen(false); }}>{value}{draftValue === value && <span>✓</span>}</button>)}</div>}</div><button type="button" onClick={saveFilter}>Done</button></div>}
    </div>
    {hasCompletedFilter && <><div className="whatsapp-segment-preview-heading"><strong>Matching contacts</strong><span><svg className="whatsapp-segment-people-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3.5 20c.6-3.5 2.4-5.5 5.5-5.5s4.9 2 5.5 5.5M16 9.5a2.5 2.5 0 1 0 0-5M15 15c2.8.2 4.6 1.9 5.2 5" /></svg>{matchingContacts.length} contacts</span></div><div className="whatsapp-segment-preview-table"><div><span>Name</span><span>Tags</span><span>Status</span></div>{matchingContacts.map(contact => <div key={contact.name}><strong>{contact.name}</strong><span>{contact.tags.length ? contact.tags.join(" · ") : "No tags"}</span><span>Opted in</span></div>)}</div></>}
    <footer><button type="button" className="whatsapp-segment-cancel" onClick={onClose}>Cancel</button><button type="button" className="whatsapp-segment-save" disabled={!name.trim() || !filters.length || filters.some(filter => !filter.value)} onClick={save}>Save segment</button></footer>
  </section>;
}

function WhatsAppSegmentsView() {
  const [building, setBuilding] = useState(false);
  const [segments, setSegments] = useState<SavedSegment[]>([]);
  const [selectedSegment, setSelectedSegment] = useState<SavedSegment | null>(null);
  const [editingSegment, setEditingSegment] = useState<SavedSegment | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SavedSegment | null>(null);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  useEffect(() => { try { setSegments(JSON.parse(window.localStorage.getItem(segmentStorageKey) || "[]") as SavedSegment[]); } catch { setSegments([]); } }, []);
  if (building) return <WhatsAppSegmentBuilder initial={editingSegment || undefined} onClose={() => { setBuilding(false); setEditingSegment(null); }} onSaved={segment => { setSegments(current => editingSegment ? current.map(item => item.id === segment.id ? segment : item) : [...current, segment]); setBuilding(false); setEditingSegment(null); }} />;
  if (!segments.length) return <WhatsAppEmptyState title="No segments yet" text="Create segments to organize and filter your contacts more efficiently." action="Create New Segment" actionClassName="whatsapp-campaign-new-button" onAction={() => setBuilding(true)} />;
  const ruleLabel = (field: SegmentField) => ({ optedIn: "Opted In", blocked: "Blocked", tags: "Tags", createdDate: "Created Date", lastSeen: "Last Seen", segment: "Segment", list: "List", requested: "Requested", intervened: "Intervened", leadStage: "Lead Stage", mauStatus: "MAU Status", conversationStatus: "WhatsApp Conversation Status", name: "Name", mobileNumber: "Mobile Number", source: "Source", firstMessage: "First Message", campaigns: "Campaigns", closed: "Closed", intervenedByAgent: "Intervened By Agent", city: "City", state: "State", last_product_purchased: "Last product purchased" }[field]);
  const segmentRules = (segment: SavedSegment): SegmentFilter[] => segment.rules ?? [{ field: "optedIn", mode: "has", value: "Yes" }, { field: "blocked", mode: "has", value: "No" }, ...(segment.rule ? [{ field: "tags" as SegmentField, mode: segment.rule.mode, value: segment.rule.tag }] : [])];
  const removeSegment = () => {
    if (!deleteTarget) return;
    const next = segments.filter(segment => segment.id !== deleteTarget.id);
    setSegments(next); setDeleteTarget(null); setSelectedSegment(null); setOpenMenu(null);
    try { window.localStorage.setItem(segmentStorageKey, JSON.stringify(next)); } catch { /* keep the current session usable */ }
  };
  if (selectedSegment) {
    const detailRules = segmentRules(selectedSegment);
    const detailContacts = segmentContacts.slice(0, selectedSegment.count);
    const allSelected = detailContacts.length > 0 && detailContacts.every(contact => selectedContacts.includes(contact.name));
    const toggleAll = () => setSelectedContacts(allSelected ? [] : detailContacts.map(contact => contact.name));
    const exportData = (format: "pdf" | "csv" | "excel") => { const rows = detailContacts.map(contact => `${contact.name},xxxxxxxx${String(Math.abs(contact.name.length * 1371)).slice(-4)},${contact.tags.join(" | ") || "No tags"}`); const csv = `Name,Mobile Number,Tags\n${rows.join("\n")}`; const content = format === "pdf" ? `Segment: ${selectedSegment.name}\n\n${csv}` : csv; const extension = format === "excel" ? "xls" : format; const mime = format === "pdf" ? "application/pdf" : format === "excel" ? "application/vnd.ms-excel" : "text/csv"; const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([content], { type: mime })); link.download = `${selectedSegment.name.replace(/\s+/g, "-").toLowerCase()}-contacts.${extension}`; link.click(); URL.revokeObjectURL(link.href); setExportMenuOpen(false); };
    return <div className="whatsapp-segment-inline-page"><section className="whatsapp-segment-inline-filters"><div className="whatsapp-segment-inline-chips">{detailRules.map((rule, index) => <button type="button" className="whatsapp-segment-inline-chip" key={`${rule.field}-${index}`} onClick={() => { setEditingSegment(selectedSegment); setSelectedSegment(null); setSelectedContacts([]); setBuilding(true); }}>{rule.field === "optedIn" ? <span className="whatsapp-segment-filter-status-icon">◉</span> : rule.field === "blocked" ? <span className="whatsapp-segment-filter-status-icon">⊘</span> : <svg className="whatsapp-segment-filter-tag-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m20 13-7 7a2 2 0 0 1-3 0l-7-7V4h9l8 8a1 1 0 0 1 0 1Z" /><circle cx="8" cy="8" r="1" /></svg>} {ruleLabel(rule.field)} <b>{rule.mode} {rule.value}</b></button>)}</div><div className="whatsapp-segment-inline-filter-actions"><button type="button" onClick={() => { setEditingSegment(selectedSegment); setSelectedSegment(null); setSelectedContacts([]); setBuilding(true); }}>＋ Add filter group</button><span><svg className="whatsapp-segment-saved-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-3.5L6 21V4Z" /></svg>Saved: {selectedSegment.name}</span></div></section><section className="whatsapp-segment-inline-contacts"><header><div><h2>Contacts</h2><p>{selectedSegment.count} contacts in this segment</p></div><div className="whatsapp-segment-inline-actions"><button type="button" disabled={!selectedContacts.length}>Broadcast</button><button type="button" className="whatsapp-segment-run-ad" disabled>Run Ad</button><div className="whatsapp-segment-export-wrap"><button type="button" onClick={() => setExportMenuOpen(open => !open)}>Actions⌄</button>{exportMenuOpen && <div className="whatsapp-segment-export-menu"><strong>Export data</strong><button type="button" onClick={() => exportData("pdf")}>PDF</button><button type="button" onClick={() => exportData("csv")}>CSV</button><button type="button" onClick={() => exportData("excel")}>Excel</button></div>}</div></div></header><div className="whatsapp-segment-inline-table"><div className="whatsapp-segment-inline-table-head"><label><input type="checkbox" checked={allSelected} onChange={toggleAll} /></label><span>Name</span><span>Mobile Number</span><span>Tags</span></div>{detailContacts.map(contact => <label key={contact.name}><input type="checkbox" checked={selectedContacts.includes(contact.name)} onChange={() => setSelectedContacts(current => current.includes(contact.name) ? current.filter(item => item !== contact.name) : [...current, contact.name])} /><strong>{contact.name}</strong><span>xxxxxxxx{String(Math.abs(contact.name.length * 1371)).slice(-4)}</span><em>{contact.tags[0] || "—"}</em></label>)}</div></section><button type="button" className="whatsapp-segment-inline-back" onClick={() => { setSelectedSegment(null); setSelectedContacts([]); }}>← Back to segments</button></div>;
  }
  return <>
    <div className="whatsapp-segments-list"><div className="whatsapp-segments-list-heading"><div><strong>Your segments</strong><span>{segments.length} saved</span></div><button type="button" className="whatsapp-campaign-new-button" onClick={() => setBuilding(true)}>＋ Create New Segment</button></div>{segments.map(segment => <article key={segment.id} role="button" tabIndex={0} onClick={() => setSelectedSegment(segment)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") setSelectedSegment(segment); }}><div><strong>{segment.name}</strong><span>{segmentRules(segment).map(rule => `${ruleLabel(rule.field)} ${rule.mode} ${rule.value}`).join(" · ")}</span></div><b>{segment.count} contacts</b><div className="whatsapp-segment-row-menu"><button type="button" aria-label={`Actions for ${segment.name}`} onClick={event => { event.stopPropagation(); setOpenMenu(openMenu === segment.id ? null : segment.id); }}>⋮</button>{openMenu === segment.id && <div className="whatsapp-segment-row-menu-popover"><button type="button" onClick={event => { event.stopPropagation(); setDeleteTarget(segment); setOpenMenu(null); }}>Delete segment</button></div>}</div></article>)}</div>
    {deleteTarget && <div className="whatsapp-segment-confirm-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setDeleteTarget(null); }}><section className="whatsapp-segment-confirm-dialog" role="alertdialog" aria-modal="true" aria-label="Confirm segment deletion"><span className="whatsapp-segment-confirm-icon">!</span><h2>Delete segment?</h2><p>“{deleteTarget.name}” will be removed permanently from this workspace.</p><div><button type="button" onClick={() => setDeleteTarget(null)}>Cancel</button><button type="button" className="danger" onClick={removeSegment}>Delete segment</button></div></section></div>}
  </>;
}

function WhatsAppSegmentsPage() {
  const [building, setBuilding] = useState(false);
  return <div className={`whatsapp-segments-page${building ? " is-building" : ""}`}><WhatsAppPageFrame title="Segments" subtitle="Create and update audience segments." action="Create New Segment" actionClassName="whatsapp-campaign-new-button" onAction={() => setBuilding(true)}>{building ? <WhatsAppSegmentBuilder onClose={() => setBuilding(false)} onSaved={() => setBuilding(false)} /> : <WhatsAppSegmentsView />}</WhatsAppPageFrame></div>;
}

function WhatsAppContactListsPage() {
  const starterLists: SavedContactList[] = [
    { id: "webinar", name: "Webinar registrations", description: "Updated Just now", contactIds: [], contactCount: 1150, source: "contacts" },
    { id: "repeat", name: "Repeat customers", description: "Updated a month ago", contactIds: [], contactCount: 2140, source: "contacts" },
    { id: "masterclass", name: "Masterclass Sep batch", description: "Updated a month ago", contactIds: [], contactCount: 980, source: "contacts" },
    { id: "walkins", name: "Store walk-ins", description: "Updated a month ago", contactIds: [], contactCount: 412, source: "contacts" },
    { id: "influencer", name: "Influencer leads", description: "Updated 2 months ago", contactIds: [], contactCount: 64, source: "contacts" },
    { id: "sample", name: "Sample requests", description: "Updated 2 months ago", contactIds: [], contactCount: 233, source: "contacts" },
  ];
  const [lists, setLists] = useState<SavedContactList[]>(starterLists);
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [createMode, setCreateMode] = useState<"contacts" | "csv">("contacts");
  const [selectedList, setSelectedList] = useState<SavedContactList | null>(null);
  const [detailPage, setDetailPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [csvCount, setCsvCount] = useState(0);
  const [contactSearch, setContactSearch] = useState("");
  const [listMenuOpen, setListMenuOpen] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SavedContactList | null>(null);
  useEffect(() => { try { const stored = window.localStorage.getItem(contactListStorageKey); if (stored) setLists(JSON.parse(stored) as SavedContactList[]); } catch { /* keep the preview usable */ } }, []);
  const closeCreate = () => { setCreateOpen(false); setCreateMode("contacts"); setSelected([]); setName(""); setFile(null); setCsvCount(0); };
  const chooseCsv = (nextFile: File | null) => { setFile(nextFile); if (!nextFile) return setCsvCount(0); const reader = new FileReader(); reader.onload = event => setCsvCount(Math.max(0, String(event.target?.result || "").trim().split(/\r?\n/).filter(Boolean).length - 1)); reader.readAsText(nextFile); };
  const saveList = () => {
    const trimmed = name.trim();
    const count = createMode === "csv" ? csvCount : selected.length;
    if (!trimmed || (createMode === "csv" && !count)) return;
    const next = [...lists, { id: `${Date.now()}`, name: trimmed, description: "Updated Just now", contactIds: selected, contactCount: count, source: createMode }];
    setLists(next); persistContactLists(next); closeCreate();
  };
  const removeList = () => {
    if (!deleteTarget) return;
    const next = lists.filter(list => list.id !== deleteTarget.id);
    setLists(next); persistContactLists(next); setDeleteTarget(null); setListMenuOpen(null);
  };
  const filtered = lists.filter(list => list.name.toLowerCase().includes(query.toLowerCase()));
  const detailContacts = referenceContactRows.filter(contact => contact.name.toLowerCase().includes(contactSearch.toLowerCase()));
  if (selectedList) return <WhatsAppPageFrame title="Lists" subtitle="Manage the contacts in this list." hideHeading><div className="whatsapp-list-detail"><button type="button" className="whatsapp-list-back" onClick={() => { setSelectedList(null); setContactSearch(""); setDetailPage(1); }}>← Lists</button><div className="whatsapp-list-detail-heading"><div><h1>{selectedList.name}</h1><p>{selectedList.contactCount ?? selectedList.contactIds.length} contacts · {selectedList.description || "Updated just now"}</p></div><button type="button" className="whatsapp-list-detail-action">＋ Add Contact</button></div><div className="whatsapp-list-detail-toolbar"><label><span aria-hidden="true">⌕</span><input value={contactSearch} onChange={event => { setContactSearch(event.target.value); setDetailPage(1); }} placeholder="Search name or mobile number" /></label><button type="button">☷ <span>Filter</span></button></div><div className="whatsapp-list-detail-actions"><button type="button" disabled>Broadcast</button><button type="button">Run Ad⌄</button><button type="button">＋ Add Contact</button><button type="button">Import⌄</button><button type="button">Actions⌄</button></div><div className="whatsapp-list-contact-table"><div className="whatsapp-list-contact-head"><span><input type="checkbox" aria-label="Select all contacts" /></span>{["Name", "Mobile Number", "Tags", "Source", "Lead Stage", "Status", "State", "Intervened By", "Last Active", "Created At", "First Message", "Incoming", "Opted In", "MAU Status", "WA Conversation Status", "$interest"].map(column => <span key={column}>{column}</span>)}</div>{detailContacts.map(contact => <div className="whatsapp-list-contact-row" key={contact.mobile}><span><input type="checkbox" aria-label={`Select ${contact.name}`} /></span>{[contact.name, contact.mobile, contact.tags, contact.source, contact.leadStage, contact.status, contact.state, contact.intervenedBy, contact.lastActive, contact.createdAt, contact.firstMessage, contact.incoming, contact.optedIn, contact.mauStatus, contact.conversationStatus, contact.interest].map((value, index) => index === 0 ? <strong key={`${contact.mobile}-${index}`}>{value}</strong> : <span key={`${contact.mobile}-${index}`}>{value}</span>)}</div>)}</div><div className="whatsapp-list-pagination"><button type="button" onClick={() => setDetailPage(page => Math.max(1, page - 1))} disabled={detailPage === 1} aria-label="Previous page">‹</button><span>{detailContacts.length ? `${(detailPage - 1) * 25 + 1}-${Math.min(detailPage * 25, detailContacts.length)} of ${detailContacts.length}` : "1-0 of 0"}</span><span>25 per page⌄</span><button type="button" onClick={() => setDetailPage(page => page + 1)} disabled={(detailPage * 25) >= detailContacts.length} aria-label="Next page">›</button></div></div></WhatsAppPageFrame>;
  return <WhatsAppPageFrame title="Lists" subtitle="Create reusable contact lists for campaigns and follow-ups." hideHeading><div className="whatsapp-contact-list-page"><div className="whatsapp-list-toolbar"><label><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search lists" /></label><div className="whatsapp-list-create-wrap"><button type="button" className="whatsapp-campaign-new-button" onClick={() => { setCreateMode("contacts"); setCreateOpen(true); }}>＋ Create list</button></div></div><div className="whatsapp-contact-list-items">{filtered.map(list => <article key={list.id} role="button" tabIndex={0} onClick={() => setSelectedList(list)} onKeyDown={event => { if (event.key === "Enter") setSelectedList(list); }}><span className="whatsapp-contact-list-mark"><WorkspaceIcon name="contact-lists" /></span><div><strong>{list.name}</strong><small>{list.contactCount ?? list.contactIds.length} contacts · {list.description || "Updated just now"}</small></div><button type="button" aria-label={`Actions for ${list.name}`} onClick={event => event.stopPropagation()}>⋮</button></article>)}</div>{!filtered.length && <div className="whatsapp-list-no-results">No lists match your search.</div>}</div>{createOpen && <div className="whatsapp-list-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) closeCreate(); }}><section className="whatsapp-list-create-modal" role="dialog" aria-modal="true" aria-label="Create list"><header><h2>Create list</h2><button type="button" onClick={closeCreate} aria-label="Close">×</button></header><div className="whatsapp-list-create-body"><div className="whatsapp-list-create-tabs"><button type="button" className={createMode === "contacts" ? "active" : ""} onClick={() => setCreateMode("contacts")}>From Contacts</button><button type="button" className={createMode === "csv" ? "active" : ""} onClick={() => setCreateMode("csv")}>From CSV</button></div><label><strong>List name</strong><input value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Repeat customers" autoFocus /></label>{createMode === "csv" && <label className="whatsapp-list-upload"><strong>Upload CSV</strong><input type="file" accept=".csv,text/csv" onChange={event => chooseCsv(event.target.files?.[0] || null)} />{file ? <span><b>CSV</b><span><strong>{file.name}</strong><small>{csvCount} contacts · {(file.size / 1024).toFixed(0)} KB</small></span><i>✓</i></span> : <span className="whatsapp-list-upload-empty">Choose a CSV file to import your contacts</span>}</label>}</div><footer><button type="button" onClick={closeCreate}>Cancel</button><button type="button" className="whatsapp-list-primary" disabled={!name.trim() || (createMode === "csv" && !csvCount)} onClick={saveList}>{createMode === "csv" ? "Create & import" : "Create & add contacts"}</button></footer></section></div>}</WhatsAppPageFrame>;
}

function WhatsAppContactListsWithDelete() {
  const starterLists: SavedContactList[] = [
    { id: "webinar", name: "Webinar registrations", description: "Updated Just now", contactIds: [], contactCount: 1150, source: "contacts" },
    { id: "repeat", name: "Repeat customers", description: "Updated a month ago", contactIds: [], contactCount: 2140, source: "contacts" },
    { id: "masterclass", name: "Masterclass Sep batch", description: "Updated a month ago", contactIds: [], contactCount: 980, source: "contacts" },
    { id: "walkins", name: "Store walk-ins", description: "Updated a month ago", contactIds: [], contactCount: 412, source: "contacts" },
    { id: "influencer", name: "Influencer leads", description: "Updated 2 months ago", contactIds: [], contactCount: 64, source: "contacts" },
    { id: "sample", name: "Sample requests", description: "Updated 2 months ago", contactIds: [], contactCount: 233, source: "contacts" },
  ];
  const [lists, setLists] = useState<SavedContactList[]>(starterLists);
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [createMode, setCreateMode] = useState<"contacts" | "csv">("contacts");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [csvCount, setCsvCount] = useState(0);
  const [listMenuOpen, setListMenuOpen] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SavedContactList | null>(null);
  const [selectedList, setSelectedList] = useState<SavedContactList | null>(null);
  useEffect(() => { try { const stored = window.localStorage.getItem(contactListStorageKey); if (stored) setLists(JSON.parse(stored) as SavedContactList[]); } catch { /* keep preview usable */ } }, []);
  const closeCreate = () => { setCreateOpen(false); setCreateMode("contacts"); setName(""); setFile(null); setCsvCount(0); };
  const chooseCsv = (nextFile: File | null) => { setFile(nextFile); if (!nextFile) return setCsvCount(0); const reader = new FileReader(); reader.onload = event => setCsvCount(Math.max(0, String(event.target?.result || "").trim().split(/\r?\n/).filter(Boolean).length - 1)); reader.readAsText(nextFile); };
  const saveList = () => { const trimmed = name.trim(); const count = createMode === "csv" ? csvCount : 0; if (!trimmed || (createMode === "csv" && !count)) return; const next = [...lists, { id: `${Date.now()}`, name: trimmed, description: "Updated Just now", contactIds: [], contactCount: count, source: createMode }]; setLists(next); persistContactLists(next); closeCreate(); };
  const removeList = () => { if (!deleteTarget) return; const next = lists.filter(list => list.id !== deleteTarget.id); setLists(next); persistContactLists(next); setDeleteTarget(null); setListMenuOpen(null); };
  const filtered = lists.filter(list => list.name.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    const openList = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest(".whatsapp-segment-row-menu")) return;
      const card = target.closest(".whatsapp-contact-list-items article");
      const listName = card?.querySelector("strong")?.textContent?.trim();
      const list = listName ? lists.find(item => item.name === listName) : undefined;
      if (list) setSelectedList(list);
    };
    document.addEventListener("click", openList);
    return () => document.removeEventListener("click", openList);
  }, [lists]);
  useEffect(() => {
    const removeMenus = () => document.querySelectorAll(".whatsapp-list-import-menu,.whatsapp-list-actions-menu").forEach(menu => menu.remove());
    const handleDropdown = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const button = target.closest<HTMLButtonElement>(".whatsapp-list-detail-actions button");
      if (!button) {
        if (!target.closest(".whatsapp-list-import-menu,.whatsapp-list-actions-menu")) removeMenus();
        return;
      }
      const label = button.textContent?.trim() || "";
      if (!label.startsWith("Import") && !label.startsWith("Actions")) return;
      event.stopPropagation();
      const kind = label.startsWith("Actions") ? "actions" : "import";
      const existing = document.querySelector<HTMLElement>(`.whatsapp-list-${kind}-menu`);
      removeMenus();
      if (existing) return;
      const menu = document.createElement("div");
      menu.className = kind === "actions" ? "whatsapp-list-actions-menu" : "whatsapp-list-import-menu";
      const items = kind === "actions" ? ["Export", "Export History", "Import History", "Manage Tags", "Block & Opt", "Edit Contact"] : ["Import Contacts", "Import and Broadcast NEW"];
      items.forEach(item => {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = item;
        if (item.endsWith(" NEW")) { option.textContent = "Import and Broadcast "; const badge = document.createElement("b"); badge.textContent = "NEW"; option.appendChild(badge); }
        option.onclick = () => { if (kind === "import") { setCreateMode(item.startsWith("Import and") ? "csv" : "contacts"); setCreateOpen(true); } menu.remove(); };
        menu.appendChild(option);
      });
      document.body.appendChild(menu);
      placeWhatsAppDropdown(menu, button, kind === "actions" ? 228 : 198);
    };
    document.addEventListener("pointerdown", handleDropdown, true);
    return () => { document.removeEventListener("pointerdown", handleDropdown, true); removeMenus(); };
  }, []);
  if (selectedList) return <WhatsAppPageFrame title="Lists" subtitle="Manage the contacts in this list." hideHeading><div className="whatsapp-list-detail"><button type="button" className="whatsapp-list-back" onClick={() => setSelectedList(null)}>← Lists</button><div className="whatsapp-list-detail-heading"><div><h1>{selectedList.name}</h1><p>{selectedList.contactCount ?? selectedList.contactIds.length} contacts · {selectedList.description || "Updated just now"}</p></div><button type="button" className="whatsapp-list-detail-action">＋ Add Contact</button></div><div className="whatsapp-list-detail-actions"><button type="button" disabled>Broadcast</button><button type="button">Run Ad⌄</button><button type="button">＋ Add Contact</button><button type="button">Import⌄</button><button type="button">Actions⌄</button></div><div className="whatsapp-list-contact-table"><div className="whatsapp-list-contact-head"><span><input type="checkbox" aria-label="Select all contacts" /></span><span>Name</span><span>Mobile Number</span><span>Tags</span><span>DOB</span></div>{segmentContacts.map((contact, index) => <div className="whatsapp-list-contact-row" key={contact.name}><span><input type="checkbox" aria-label={`Select ${contact.name}`} /></span><strong>{contact.name}</strong><span>xxxxxxxx{String(3390 + index * 782).slice(-4)}</span><em className={contact.tags[0] === "Customers" ? "customer" : "lead"}>{contact.tags[0] || "webinar"}</em><span>{index % 3 === 0 ? "12/03/1994" : "—"}</span></div>)}</div></div></WhatsAppPageFrame>;
  return <WhatsAppPageFrame title="Lists" subtitle="Create reusable contact lists for campaigns and follow-ups." hideHeading><div className="whatsapp-contact-list-page"><div className="whatsapp-list-toolbar"><label><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search lists" /></label><div className="whatsapp-list-create-wrap"><button type="button" className="whatsapp-campaign-new-button" onClick={() => { setCreateMode("contacts"); setCreateOpen(true); }}>＋ Create list</button></div></div><div className="whatsapp-contact-list-items">{filtered.map(list => <article key={list.id} role="button" tabIndex={0} onClick={() => setListMenuOpen(null)}><span className="whatsapp-contact-list-mark"><WorkspaceIcon name="contact-lists" /></span><div><strong>{list.name}</strong><small>{list.contactCount ?? list.contactIds.length} contacts · {list.description || "Updated just now"}</small></div><div className="whatsapp-segment-row-menu"><button type="button" aria-label={`Actions for ${list.name}`} onClick={event => { event.stopPropagation(); setListMenuOpen(listMenuOpen === list.id ? null : list.id); }}>⋮</button>{listMenuOpen === list.id && <div className="whatsapp-segment-row-menu-popover"><button type="button" onClick={event => { event.stopPropagation(); setDeleteTarget(list); setListMenuOpen(null); }}>Delete list</button></div>}</div></article>)}</div>{!filtered.length && <div className="whatsapp-list-no-results">No lists match your search.</div>}</div>{deleteTarget && <div className="whatsapp-segment-confirm-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setDeleteTarget(null); }}><section className="whatsapp-segment-confirm-dialog" role="alertdialog" aria-modal="true" aria-label="Confirm list deletion"><span className="whatsapp-segment-confirm-icon">!</span><h2>Delete list?</h2><p>“{deleteTarget.name}” will be removed permanently from this workspace.</p><div><button type="button" onClick={() => setDeleteTarget(null)}>Cancel</button><button type="button" className="danger" onClick={removeList}>Delete list</button></div></section></div>}{createOpen && <div className="whatsapp-list-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) closeCreate(); }}><section className="whatsapp-list-create-modal" role="dialog" aria-modal="true" aria-label="Create list"><header><h2>Create list</h2><button type="button" onClick={closeCreate} aria-label="Close">×</button></header><div className="whatsapp-list-create-body"><div className="whatsapp-list-create-tabs"><button type="button" className={createMode === "contacts" ? "active" : ""} onClick={() => setCreateMode("contacts")}>From Contacts</button><button type="button" className={createMode === "csv" ? "active" : ""} onClick={() => setCreateMode("csv")}>From CSV</button></div><label><strong>List name</strong><input value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Repeat customers" autoFocus /></label>{createMode === "csv" && <label className="whatsapp-list-upload"><strong>Upload CSV</strong><input type="file" accept=".csv,text/csv" onChange={event => chooseCsv(event.target.files?.[0] || null)} />{file ? <span><b>CSV</b><span><strong>{file.name}</strong><small>{csvCount} contacts · {(file.size / 1024).toFixed(0)} KB</small></span><i>✓</i></span> : <span className="whatsapp-list-upload-empty">Choose a CSV file to import your contacts</span>}</label>}</div><footer><button type="button" onClick={closeCreate}>Cancel</button><button type="button" className="whatsapp-list-primary" disabled={!name.trim() || (createMode === "csv" && !csvCount)} onClick={saveList}>{createMode === "csv" ? "Create & import" : "Create & add contacts"}</button></footer></section></div>}</WhatsAppPageFrame>;
}

type CampaignReport = { id: string; generatedAt: string; generatedBy: string; email: string; status: "Ready" };
const campaignReportsStorageKey = "axevio-whatsapp-campaign-reports";

function WhatsAppCampaignReportsView({ reports, onGenerate }: { reports: CampaignReport[]; onGenerate: () => void }) {
  const [downloadFor, setDownloadFor] = useState<string | null>(null);
  const [deliveryMenuOpen, setDeliveryMenuOpen] = useState(false);
  const downloadReport = (report: CampaignReport, format: "pdf" | "excel" | "docs") => {
    const extension = format === "excel" ? "csv" : format === "docs" ? "doc" : "pdf";
    const mime = format === "excel" ? "text/csv" : format === "docs" ? "application/msword" : "application/pdf";
    const content = format === "excel" ? `Report,Generated by,Generated at\nCampaign report,${report.generatedBy},${report.generatedAt}\n` : `Campaign report\nGenerated by: ${report.generatedBy}\nGenerated at: ${report.generatedAt}\n`;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([content], { type: mime }));
    link.download = `campaign-report-${report.id}.${extension}`;
    link.click();
    URL.revokeObjectURL(link.href);
    setDownloadFor(null);
  };
  return <div className="whatsapp-campaign-reports">
    <section className="whatsapp-report-delivery-card"><div><span className="whatsapp-report-eyebrow">REPORT DELIVERY</span><h2>Generate a campaign report</h2><p>Receive delivery, engagement and conversion data at your saved email address.</p></div><div className="whatsapp-report-email"><span>Report email</span><strong>demo@axevio.ai</strong><div className="whatsapp-report-delivery-action"><button type="button" className="whatsapp-campaign-new-button" onClick={() => setDeliveryMenuOpen(open => !open)}>Generate report⌄</button>{deliveryMenuOpen && <div className="whatsapp-report-download-menu"><button type="button" onClick={() => { onGenerate(); setDeliveryMenuOpen(false); }}>PDF</button><button type="button" onClick={() => { onGenerate(); setDeliveryMenuOpen(false); }}>Excel</button><button type="button" onClick={() => { onGenerate(); setDeliveryMenuOpen(false); }}>Docs</button></div>}</div></div></section>
    <section className="whatsapp-report-history"><div className="whatsapp-report-history-heading"><div><h2>Report history</h2><p>Every generated report stays here so it can be generated again.</p></div><span>{reports.length} {reports.length === 1 ? "report" : "reports"}</span></div>{reports.length ? <div className="whatsapp-report-history-list">{reports.map(report => <article key={report.id}><span className="whatsapp-report-status">✓</span><div><strong>Campaign report</strong><small>{report.generatedAt} · Generated by {report.generatedBy}</small></div><span className="whatsapp-report-ready">{report.status}</span><div className="whatsapp-report-actions"><button type="button" className="whatsapp-campaign-new-button" onClick={onGenerate}>Generate again</button><button type="button" className="whatsapp-campaign-new-button" onClick={() => setDownloadFor(downloadFor === report.id ? null : report.id)}>Download⌄</button>{downloadFor === report.id && <div className="whatsapp-report-download-menu"><button type="button" onClick={() => downloadReport(report, "pdf")}>PDF</button><button type="button" onClick={() => downloadReport(report, "excel")}>Excel</button><button type="button" onClick={() => downloadReport(report, "docs")}>Docs</button></div>}</div></article>)}</div> : <div className="whatsapp-report-history-empty"><span>＋</span><strong>No reports generated yet</strong><p>Generate your first report and it will appear here.</p></div>}</section>
  </div>;
}

function WhatsAppCampaignReportsPage() {
  const [reports, setReports] = useState<CampaignReport[]>([]);
  const [campaignPickerOpen, setCampaignPickerOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState("All campaigns");
  useEffect(() => { try { setReports(JSON.parse(window.localStorage.getItem(campaignReportsStorageKey) || "[]") as CampaignReport[]); } catch { setReports([]); } }, []);
  const generateReport = () => {
    const report: CampaignReport = { id: `${Date.now()}`, generatedAt: new Date().toLocaleString([], { dateStyle: "medium", timeStyle: "short" }), generatedBy: "You", email: "demo@axevio.ai", status: "Ready" };
    setReports(current => { const next = [report, ...current]; try { window.localStorage.setItem(campaignReportsStorageKey, JSON.stringify(next)); } catch { /* history remains visible for this session */ } return next; });
  };
  const campaigns = ["All campaigns", "October Hindi Demo", "Product Launch Broadcast", "Customer Follow-up"];
  return <WhatsAppPageFrame title="Campaign Reports" subtitle="Generate delivery, engagement and conversion reports for WhatsApp campaigns." action="Select Campaign" actionClassName="whatsapp-campaign-new-button" onAction={() => setCampaignPickerOpen(open => !open)} actionMenu={campaignPickerOpen && <div className="whatsapp-campaign-picker whatsapp-report-download-menu" role="menu">{campaigns.map(campaign => <button type="button" className={selectedCampaign === campaign ? "selected" : ""} key={campaign} onClick={() => { setSelectedCampaign(campaign); setCampaignPickerOpen(false); }}>{campaign}{selectedCampaign === campaign && <span>✓</span>}</button>)}</div>}><div className="whatsapp-selected-campaign">Campaign: <strong>{selectedCampaign}</strong></div><WhatsAppCampaignReportsView reports={reports} onGenerate={generateReport} /></WhatsAppPageFrame>;
}

const basicAutomationItems = [["Out of Office Message", "Reply outside working hours.", "Thanks for reaching out. Our team is currently away and will reply during working hours."], ["Welcome Message", "Greet new customers and returning customers after 24 hours.", "Hi! Thanks for contacting us. How can we help you today?"], ["Delayed Response Message", "Reply when your team is delayed.", "Thanks for your patience. Our team will be with you shortly."]] as const;
const basicAutomationStorageKey = "axevio-whatsapp-basic-automation-messages";
const businessHoursStorageKey = "axevio-whatsapp-business-hours";
type DaySchedule = { enabled: boolean; start: string; end: string };
type BusinessHours = { timezone: string; schedule: Record<string, DaySchedule> };
const businessDayOptions = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const timezoneOptions = ["Asia/Kolkata (+05:30)", "Asia/Dubai (+04:00)", "Asia/Singapore (+08:00)", "Europe/London (+00:00)", "Europe/Paris (+01:00)", "America/New_York (-05:00)", "America/Los_Angeles (-08:00)", "Australia/Sydney (+10:00)"];
const defaultBusinessHours: BusinessHours = { timezone: "Asia/Kolkata (+05:30)", schedule: Object.fromEntries(businessDayOptions.map(day => [day, { enabled: ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day), start: "10:00", end: "18:00" }])) };
const basicAutomationToggleStorageKey = "axevio-whatsapp-basic-automation-toggles";

function WhatsAppBasicAutomationsView() {
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [savedMessages, setSavedMessages] = useState<Record<string, string>>({});
  const [hours, setHours] = useState<BusinessHours>(defaultBusinessHours);
  const [hoursDraft, setHoursDraft] = useState<BusinessHours>(hours);
  const [editingHours, setEditingHours] = useState(false);
  const [timezonePickerOpen, setTimezonePickerOpen] = useState(false);
  const [toggleSettings, setToggleSettings] = useState({ autoResolve: true, readReceipts: false, typingIndicators: false });
  useEffect(() => { try { setSavedMessages(JSON.parse(window.localStorage.getItem(basicAutomationStorageKey) || "{}") as Record<string, string>); } catch { setSavedMessages({}); } }, []);
  useEffect(() => { try { const stored = JSON.parse(window.localStorage.getItem(businessHoursStorageKey) || "null") as Partial<BusinessHours> | null; if (stored?.schedule && stored.timezone) { const next = { timezone: stored.timezone, schedule: { ...defaultBusinessHours.schedule, ...stored.schedule } } as BusinessHours; setHours(next); setHoursDraft(next); } } catch { /* use defaults */ } }, []);
  useEffect(() => { try { const stored = JSON.parse(window.localStorage.getItem(basicAutomationToggleStorageKey) || "null"); if (stored) setToggleSettings(current => ({ ...current, ...stored })); } catch { /* use defaults */ } }, []);
  const openEditor = (title: string, defaultMessage: string) => { setEditing(title); setDraft(savedMessages[title] || defaultMessage); };
  const cancelEditor = () => { setEditing(null); setDraft(""); };
  const saveMessage = (title: string) => { const next = { ...savedMessages, [title]: draft.trim() }; setSavedMessages(next); try { window.localStorage.setItem(basicAutomationStorageKey, JSON.stringify(next)); } catch { /* keep saved state visible for this session */ } cancelEditor(); };
  const formatTime = (value: string) => { const [hour, minute] = value.split(":").map(Number); const suffix = hour >= 12 ? "PM" : "AM"; const displayHour = hour % 12 || 12; return `${displayHour}:${String(minute).padStart(2, "0")} ${suffix}`; };
  const enabledDays = businessDayOptions.filter(day => hours.schedule[day]?.enabled);
  const dayLabel = enabledDays.length === 7 ? "Every day" : enabledDays.length === 5 && businessDayOptions.slice(0, 5).every(day => enabledDays.includes(day)) ? "Mon–Fri" : enabledDays.join(" · ") || "No days selected";
  const firstSchedule = hours.schedule[enabledDays[0] || "Mon"] || { start: "10:00", end: "18:00" };
  const saveHours = () => { if (!Object.values(hoursDraft.schedule).some(day => day.enabled)) return; setHours(hoursDraft); try { window.localStorage.setItem(businessHoursStorageKey, JSON.stringify(hoursDraft)); } catch { /* keep saved state visible for this session */ } setEditingHours(false); };
  const updateToggle = (key: keyof typeof toggleSettings) => setToggleSettings(current => {
    const next = { ...current, [key]: !current[key] };
    if (key === "readReceipts" && next.readReceipts === false) next.typingIndicators = false;
    try { window.localStorage.setItem(basicAutomationToggleStorageKey, JSON.stringify(next)); } catch { /* keep state visible for this session */ }
    return next;
  });
  const toggleCard = (title: string, description: string, key: keyof typeof toggleSettings, disabled = false) => <article className={`whatsapp-automation-toggle-card ${disabled ? "disabled" : ""}`} key={title}><div><div className="whatsapp-automation-toggle-title"><h2>{title}</h2></div><p>{description}</p></div><button type="button" className={`whatsapp-brand-toggle ${toggleSettings[key] ? "on" : ""}`} disabled={disabled} aria-pressed={toggleSettings[key]} onClick={() => updateToggle(key)}><i /></button></article>;
  return <div className="whatsapp-basic-automations"><section className="whatsapp-panel whatsapp-working-hours-card"><div><span className="whatsapp-automation-eyebrow">BUSINESS HOURS</span><h2>Working hours</h2><strong>{dayLabel} · {formatTime(firstSchedule.start)}–{formatTime(firstSchedule.end)}</strong><small className="whatsapp-hours-timezone">{hours.timezone}</small></div><div className="whatsapp-working-hours-actions"><span className="whatsapp-automation-hours-status">Active</span><button type="button" className="whatsapp-campaign-new-button" onClick={() => { setHoursDraft(hours); setEditingHours(open => !open); }}>{editingHours ? "Close" : "Edit hours"}</button></div></section>{editingHours && <section className="whatsapp-hours-editor"><div className="whatsapp-hours-timezone-field"><strong>Timezone</strong><div className="whatsapp-timezone-picker"><button type="button" className="whatsapp-timezone-trigger" onClick={() => setTimezonePickerOpen(open => !open)}>{hoursDraft.timezone}<span>⌄</span></button>{timezonePickerOpen && <div className="whatsapp-timezone-menu">{timezoneOptions.map(zone => <button type="button" className={hoursDraft.timezone === zone ? "selected" : ""} key={zone} onClick={() => { setHoursDraft(current => ({ ...current, timezone: zone })); setTimezonePickerOpen(false); }}>{zone}{hoursDraft.timezone === zone && <span>✓</span>}</button>)}</div>}</div></div><div className="whatsapp-hours-day-list"><strong>Working days and hours</strong>{businessDayOptions.map(day => { const schedule = hoursDraft.schedule[day]; return <div className="whatsapp-hours-day-row" key={day}><button type="button" className={`whatsapp-hours-toggle ${schedule.enabled ? "selected" : ""}`} onClick={() => setHoursDraft(current => ({ ...current, schedule: { ...current.schedule, [day]: { ...current.schedule[day], enabled: !current.schedule[day].enabled } } }))}>{schedule.enabled ? "✓" : ""}</button><b>{day}</b>{schedule.enabled ? <><input type="time" value={schedule.start} onChange={event => setHoursDraft(current => ({ ...current, schedule: { ...current.schedule, [day]: { ...current.schedule[day], start: event.target.value } } }))} /><span>to</span><input type="time" value={schedule.end} onChange={event => setHoursDraft(current => ({ ...current, schedule: { ...current.schedule, [day]: { ...current.schedule[day], end: event.target.value } } }))} /></> : <em>Closed</em>}</div>; })}</div><div className="whatsapp-hours-editor-actions"><button type="button" className="whatsapp-automation-cancel" onClick={() => setEditingHours(false)}>Cancel</button><button type="button" className="whatsapp-automation-save" disabled={!Object.values(hoursDraft.schedule).some(day => day.enabled)} onClick={saveHours}>Save hours</button></div></section>}<section className="whatsapp-automation-toggle-list">{toggleCard("Auto Resolve Chats", "Disable auto resolve intervened chats.", "autoResolve")}{toggleCard("Manage Read Receipts", "Enable to allow others to see whether you've read their messages or not. This will be applied to all incoming chats.", "readReceipts")}{toggleCard("Show Typing Indicators", "Enable Read Receipts first to use typing indicators.", "typingIndicators", !toggleSettings.readReceipts)}</section><section className="whatsapp-automation-list">{basicAutomationItems.map(([title, description, defaultMessage]) => <article className="whatsapp-automation-card" key={title}><div className="whatsapp-automation-card-heading"><div><h2>{title}</h2><p>{description}</p></div><button type="button" className="whatsapp-campaign-new-button" onClick={() => editing === title ? cancelEditor() : openEditor(title, defaultMessage)}>{editing === title ? "Close" : "Setup"}</button></div>{savedMessages[title] && <div className="whatsapp-automation-saved"><span>Saved message</span><p>{savedMessages[title]}</p></div>}{editing === title && <div className="whatsapp-automation-editor"><label>Message<textarea value={draft} onChange={event => setDraft(event.target.value)} rows={4} placeholder="Write the WhatsApp message customers should receive..." /></label><div><button type="button" className="whatsapp-automation-cancel" onClick={cancelEditor}>Cancel</button><button type="button" className="whatsapp-automation-save" disabled={!draft.trim()} onClick={() => saveMessage(title)}>Save message</button></div></div>}</article>)}</section></div>;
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

type CustomAutoReply = { id: string; name: string; trigger: string; reply: string; workflow: string; updatedAt: string };
const customAutoReplyStorageKey = "axevio-whatsapp-custom-auto-replies";
const customReplyWorkflows = ["No workflow", "Lead capture and follow-up", "Order processing and fulfillment", "Returns and refund management"];

function WhatsAppCustomAutoReplyBuilder({ initial, onClose, onSaved }: { initial?: CustomAutoReply; onClose: () => void; onSaved: (reply: CustomAutoReply) => void }) {
  const [name, setName] = useState(initial?.name || "");
  const [trigger, setTrigger] = useState(initial?.trigger || "");
  const [reply, setReply] = useState(initial?.reply || "");
  const [workflow, setWorkflow] = useState(initial?.workflow || customReplyWorkflows[0]);
  const [workflowConnected, setWorkflowConnected] = useState(Boolean(initial?.workflow && initial.workflow !== "No workflow"));
  const [workflowPickerOpen, setWorkflowPickerOpen] = useState(false);
  const save = () => {
    if (!name.trim() || !trigger.trim() || !reply.trim()) return;
    onSaved({ id: initial?.id || `${Date.now()}`, name: name.trim(), trigger: trigger.trim(), reply: reply.trim(), workflow, updatedAt: new Date().toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" }) });
  };
  return <section className="whatsapp-custom-reply-builder" aria-label="Custom auto reply editor">
    <header><div><span className="whatsapp-reply-eyebrow">CUSTOM AUTO REPLY</span><h2>{initial ? "Edit custom reply" : "Create a custom reply"}</h2><p>Tell the AI what the customer may ask and how it should respond.</p></div><button type="button" className="whatsapp-segment-close" onClick={onClose} aria-label="Close editor">×</button></header>
    <div className="whatsapp-custom-reply-form">
      <label><strong>Reply name</strong><input value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Pricing questions" autoFocus /></label>
      <label><strong>When the customer sends</strong><textarea value={trigger} onChange={event => setTrigger(event.target.value)} rows={3} placeholder="e.g. How much does the premium plan cost?" /><small>Add the question or intent this reply should recognize.</small></label>
      <label><strong>AI should reply</strong><textarea value={reply} onChange={event => setReply(event.target.value)} rows={4} placeholder="Write the helpful WhatsApp response the AI should send..." /><small>This response is used when the customer message matches the trigger.</small></label>
      <div className="whatsapp-custom-reply-workflow"><strong>After replying, connect to a workflow <em>Optional</em></strong>{workflowConnected ? <div className="whatsapp-custom-reply-workflow-row"><div className="whatsapp-workflow-picker"><button type="button" className="whatsapp-workflow-picker-trigger" onClick={() => setWorkflowPickerOpen(open => !open)}>{workflow}<span>⌄</span></button>{workflowPickerOpen && <div className="whatsapp-workflow-picker-menu">{customReplyWorkflows.filter(item => item !== "No workflow").map(item => <button type="button" className={workflow === item ? "selected" : ""} key={item} onClick={() => { setWorkflow(item); setWorkflowPickerOpen(false); }}>{item}{workflow === item && <span>✓</span>}</button>)}</div>}</div><button type="button" onClick={() => { setWorkflow(customReplyWorkflows[0]); setWorkflowConnected(false); setWorkflowPickerOpen(false); }}>Remove</button></div> : <button type="button" className="whatsapp-workflow-connect-button" onClick={() => setWorkflowConnected(true)}>＋ Connect workflow</button>}<small>Use this when the conversation needs a follow-up action.</small></div>
    </div>
    <footer><button type="button" className="whatsapp-reply-cancel" onClick={onClose}>Cancel</button><button type="button" className="whatsapp-reply-save" disabled={!name.trim() || !trigger.trim() || !reply.trim()} onClick={save}>{initial ? "Save changes" : "Save custom reply"}</button></footer>
  </section>;
}

function WhatsAppCustomAutoRepliesPage() {
  const [replies, setReplies] = useState<CustomAutoReply[]>([]);
  const [editing, setEditing] = useState<CustomAutoReply | null>(null);
  const [building, setBuilding] = useState(false);
  useEffect(() => { try { setReplies(JSON.parse(window.localStorage.getItem(customAutoReplyStorageKey) || "[]") as CustomAutoReply[]); } catch { setReplies([]); } }, []);
  const persist = (next: CustomAutoReply[]) => { setReplies(next); try { window.localStorage.setItem(customAutoReplyStorageKey, JSON.stringify(next)); } catch { /* keep the editor usable for this session */ } };
  const saveReply = (item: CustomAutoReply) => { persist(editing ? replies.map(current => current.id === item.id ? item : current) : [item, ...replies]); setBuilding(false); setEditing(null); };
  const openCreate = () => { setEditing(null); setBuilding(true); };
  if (building) return <WhatsAppPageFrame title="Custom Auto Replies" subtitle="Auto-reply to specific customer questions."><WhatsAppCustomAutoReplyBuilder initial={editing || undefined} onClose={() => { setBuilding(false); setEditing(null); }} onSaved={saveReply} /></WhatsAppPageFrame>;
  return <WhatsAppPageFrame title="Custom Auto Replies" subtitle="Auto-reply to specific customer questions." action="Add New Custom Reply" actionClassName="whatsapp-campaign-new-button" onAction={openCreate}>
    <div className="whatsapp-info-banner"><strong>AI Intent Matching</strong> can route customer messages to the correct reply or workflow.</div>
    {replies.length ? <section className="whatsapp-custom-reply-list"><div className="whatsapp-custom-reply-list-head"><strong>Your custom replies</strong><span>{replies.length} saved</span></div>{replies.map(item => <article key={item.id}><div><strong>{item.name}</strong><span>When: {item.trigger}</span></div><div><strong>AI reply</strong><span>{item.reply}</span></div><span>{item.workflow === "No workflow" ? "Reply only" : item.workflow}</span><small>{item.updatedAt}</small><button type="button" className="whatsapp-custom-reply-edit" onClick={() => { setEditing(item); setBuilding(true); }}>Edit</button></article>)}</section> : <section className="whatsapp-custom-reply-empty"><WhatsAppEmptyState title="No custom replies yet" text="Create a reply for common customer questions and optionally continue with a workflow." action="Add New Custom Reply" actionClassName="whatsapp-campaign-new-button" onAction={openCreate} /></section>}
  </WhatsAppPageFrame>;
}

function IntentGlyph({ name }: { name: "matches" | "wallet" | "target" | "failed" | "mapping" | "order" | "refund" | "cancel" | "context" | "layers" | "language" | "shield" | "help" | "test" | "activity" | "check" | "info" | "warning" }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const icons: Record<string, React.ReactNode> = {
    matches: <><path d="M4 13a8 8 0 1 0 3-6" /><path d="M4 5v5h5" /><path d="m8 13 2 2 5-5" /></>, wallet: <><path d="M4 7h15a2 2 0 0 1 2 2v9H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14" /><path d="M16 13h5" /><circle cx="16" cy="13" r=".5" fill="currentColor" /></>, target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="m17 7 3-3M17 4h3v3" /></>, failed: <><path d="M12 3v11" /><path d="M7 9 12 14l5-5" /><path d="M5 20h14" /></>, mapping: <><circle cx="5" cy="5" r="2" /><circle cx="19" cy="12" r="2" /><circle cx="5" cy="19" r="2" /><path d="M7 5h4a4 4 0 0 1 4 4v1M17 14a4 4 0 0 1-4 4H7" /></>, order: <><path d="M3 4h2l2 11h10l2-8H6" /><circle cx="9" cy="19" r="1" /><circle cx="17" cy="19" r="1" /></>, refund: <><path d="M5 8h10a4 4 0 1 1 0 8H7" /><path d="m8 5-3 3 3 3" /></>, cancel: <><circle cx="12" cy="12" r="8" /><path d="m9 9 6 6M15 9l-6 6" /></>, context: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>, layers: <><path d="m4 8 8-4 8 4-8 4-8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></>, language: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>, shield: <><path d="m12 3 7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>, help: <><circle cx="12" cy="12" r="9" /><path d="M9.7 9a2.4 2.4 0 1 1 4 1.8c-1 .7-1.7 1.1-1.7 2.7M12 17h.01" /></>, test: <><path d="M9 3h6M10 3v5l-5 10a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3L14 8V3" /><path d="M8 15h8" /></>, activity: <><path d="M3 12h4l2-5 4 10 2-5h6" /></>, check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>, info: <><circle cx="12" cy="12" r="9" /><path d="M12 10v6M12 7h.01" /></>, warning: <><path d="m12 4 9 16H3L12 4Z" /><path d="M12 9v5M12 17h.01" /></>,
  };
  return <svg className="wa-intent-glyph" {...common}>{icons[name]}</svg>;
}

function WhatsAppIntentMatchingPage() {
  const [useContext, setUseContext] = useState(true);
  const [multiIntent, setMultiIntent] = useState(true);
  const [language, setLanguage] = useState("All Languages");
  const [threshold, setThreshold] = useState("70%");
  const [fallback, setFallback] = useState("Ask Customer");
  const [testMessage, setTestMessage] = useState("Mera order abhi tak deliver nahi hua hai.");
  const [tested, setTested] = useState(false);
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(".wa-intent-live-chip");
    if (!chip) return;
    chip.setAttribute("role", "button");
    chip.setAttribute("tabindex", "0");
    chip.setAttribute("aria-pressed", "true");
    const toggle = () => {
      const enabled = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", String(enabled));
      chip.classList.toggle("is-disabled", !enabled);
      const text = chip.lastChild;
      if (text?.nodeType === Node.TEXT_NODE) text.nodeValue = enabled ? " Active" : " Disabled";
    };
    chip.addEventListener("click", toggle);
    chip.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); } });
    return () => chip.removeEventListener("click", toggle);
  }, []);
  const mappings = [["Order Tracking", "Where is my order?, When will it arrive?", "Order Tracking Workflow", "green"], ["Refund Request", "I want a refund, Return my money", "Refund Workflow", "mint"], ["Cancel Order", "Cancel my order, Stop order", "Cancellation Workflow", "deep"]];
  const toggle = (value: boolean, setValue: (next: boolean) => void) => <button type="button" className={`wa-intent-switch ${value ? "on" : ""}`} onClick={() => setValue(!value)} aria-pressed={value}><i /></button>;
  return <WhatsAppPageFrame title="AI Intent Matching" subtitle="Get AI to select the right reply for customers." hideHeading><div className="wa-intent-match-page"><header className="wa-intent-match-header"><div><span className="wa-intent-match-eyebrow">AUTOMATION INTELLIGENCE</span><h1>AI Intent Matching</h1><p>Map customer intents to the right workflows and keep every response on-brand.</p></div><div className="wa-intent-match-header-actions"><button type="button" className="wa-intent-live-chip" aria-label="Toggle AI intent matching"><i /> Active</button></div></header><section className="wa-intent-metrics">{[["matches", "1,250", "Successful Matches", "+12%"], ["wallet", "₹250.00", "Total Deduction", "+18%"], ["target", "94.2%", "Accuracy Rate", "+2%"], ["failed", "89", "Failed Matches", "-3%"]].map(([icon, value, label, trend]) => <article key={label}><span className="wa-intent-metric-icon"><IntentGlyph name={icon as "matches" | "wallet" | "target" | "failed"} /></span><div><strong>{value}</strong><small>{label}</small></div><b className={trend.startsWith("-") ? "down" : ""}>{trend}</b></article>)}</section><div className="wa-intent-match-grid"><div className="wa-intent-match-main"><section className="wa-intent-panel wa-intent-mappings"><header><div><h2><IntentGlyph name="mapping" /> Intent → Workflow Mapping</h2><p>Map customer intents to the right workflows using AI.</p></div><span className="wa-intent-count"><i /> 3 Active</span></header><div className="wa-intent-mapping-list">{mappings.map(([title, examples, workflow, tone]) => <article key={title}><span className={`wa-intent-row-icon ${tone}`}><IntentGlyph name={title === "Order Tracking" ? "order" : title === "Refund Request" ? "refund" : "cancel"} /></span><div className="wa-intent-row-copy"><strong>{title}</strong><small>Examples: {examples}</small></div><b className="wa-intent-arrow">→</b><span className={`wa-intent-workflow-pill ${tone}`}><IntentGlyph name="mapping" /> {workflow}</span><em>Active</em><button type="button" className="wa-intent-row-menu" aria-label={`Actions for ${title}`}>⋮</button></article>)}</div></section><section className="wa-intent-panel wa-intent-test"><header><div><h2><IntentGlyph name="test" /> Test Your AI Intent</h2><p>Try a customer message and see what intent is detected.</p></div><span className="wa-intent-test-mark"><IntentGlyph name="activity" /></span></header><label><input value={testMessage} maxLength={500} onChange={event => { setTestMessage(event.target.value); setTested(false); }} /><small>{testMessage.length}/500</small></label><button type="button" className="wa-intent-run-button" onClick={() => setTested(true)}><IntentGlyph name="target" /> Run Test</button>{tested && <div className="wa-intent-test-result"><div><span>{testMessage}</span><small>3:25 PM　✓✓</small></div><b>→</b><div><strong><IntentGlyph name="check" /> 96% Confidence</strong><h3>Order Tracking</h3><span>→　Order Tracking Workflow</span></div><div className="wa-intent-auto"><strong><IntentGlyph name="check" /> Auto-Execute</strong><small>(Needs Order ID)</small></div></div>}</section></div><aside className="wa-intent-match-side"><section className="wa-intent-panel wa-intent-intelligence"><header><span className="wa-intent-side-icon"><IntentGlyph name="target" /></span><div><h2><IntentGlyph name="target" /> Matching Intelligence</h2><p>Configure how AI understands and matches intents.</p></div></header><div className="wa-intent-setting"><span><IntentGlyph name="context" /></span><div><strong>Use Conversation Context</strong><small>Consider previous messages</small></div>{toggle(useContext, setUseContext)}</div><div className="wa-intent-setting"><span><IntentGlyph name="layers" /></span><div><strong>Multi-Intent Detection</strong><small>Identify multiple requests</small></div>{toggle(multiIntent, setMultiIntent)}</div><label className="wa-intent-setting wa-intent-select-setting"><span><IntentGlyph name="language" /></span><div><strong>Language Support</strong><small>English, Hindi & Hinglish</small></div><select value={language} onChange={event => setLanguage(event.target.value)}><option>All Languages</option><option>English</option><option>Hindi</option><option>Hinglish</option></select></label><label className="wa-intent-setting wa-intent-select-setting"><span><IntentGlyph name="shield" /></span><div><strong>Confidence Threshold</strong><small>Minimum confidence to auto-execute</small></div><select value={threshold} onChange={event => setThreshold(event.target.value)}><option>70%</option><option>80%</option><option>90%</option></select></label><label className="wa-intent-setting wa-intent-select-setting"><span><IntentGlyph name="help" /></span><div><strong>Fallback Action</strong><small>When intent is unclear</small></div><select value={fallback} onChange={event => setFallback(event.target.value)}><option>Ask Customer</option><option>Route to Agent</option><option>Do Nothing</option></select></label></section><section className="wa-intent-panel wa-intent-activity"><header><div><h2><IntentGlyph name="activity" /> Recent Activity</h2></div><button type="button">View All　→</button></header>{[["check", "Order Tracking matched for “Mera order kahan hai?”", "2 min ago · 98% confidence", "Executed", "success"], ["info", "Refund intent detected for “Mujhe refund chahiye”", "5 min ago · 92% confidence", "Matched", "info"], ["warning", "Low confidence for “Hello”", "8 min ago · 67% confidence", "Asked", "warning"]].map(([icon, title, meta, status, tone]) => <div className="wa-intent-activity-row" key={title}><span className={`wa-intent-activity-icon ${tone}`}><IntentGlyph name={icon as "check" | "info" | "warning"} /></span><div><strong>{title}</strong><small>{meta}</small></div><b className={tone}>{status}</b></div>)}</section></aside></div></div></WhatsAppPageFrame>;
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
  useEffect(() => {
    if (page === "Lists") return;
    const closeMenu = () => document.querySelector(".whatsapp-list-import-menu")?.remove();
    const handleImportClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const button = target.closest<HTMLButtonElement>("button");
      if (!button || !button.textContent?.trim().startsWith("Import")) return;
      event.stopPropagation();
      closeMenu();
      const menu = document.createElement("div");
      menu.className = "whatsapp-list-import-menu";
      const contacts = document.createElement("button");
      contacts.type = "button";
      contacts.textContent = "Import Contacts";
      const broadcast = document.createElement("button");
      broadcast.type = "button";
      broadcast.append("Import and Broadcast ");
      const badge = document.createElement("b");
      badge.textContent = "NEW";
      broadcast.appendChild(badge);
      contacts.onclick = closeMenu;
      broadcast.onclick = closeMenu;
      menu.append(contacts, broadcast);
      document.body.appendChild(menu);
      placeWhatsAppDropdown(menu, button, 198);
    };
    document.addEventListener("pointerdown", handleImportClick, true);
    return () => { document.removeEventListener("pointerdown", handleImportClick, true); closeMenu(); };
  }, []);
  useEffect(() => {
    if (page === "Lists") return;
    const closeMenu = () => document.querySelector(".whatsapp-list-actions-menu")?.remove();
    const handleActionsClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const button = target.closest<HTMLButtonElement>("button");
      if (!button || !button.textContent?.trim().startsWith("Actions")) return;
      event.stopPropagation();
      closeMenu();
      const menu = document.createElement("div");
      menu.className = "whatsapp-list-actions-menu";
      menu.dataset.trigger = "actions";
      ["Export", "Export History", "Import History", "Manage Tags", "Block & Opt", "Edit Contact"].forEach(label => {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = label;
        option.onclick = closeMenu;
        menu.appendChild(option);
      });
      document.body.appendChild(menu);
      placeWhatsAppDropdown(menu, button, 228);
    };
    document.addEventListener("pointerdown", handleActionsClick, true);
    return () => { document.removeEventListener("pointerdown", handleActionsClick, true); closeMenu(); };
  }, []);
  useEffect(() => {
    if (page === "Lists") return;
    const button = Array.from(document.querySelectorAll<HTMLButtonElement>(".whatsapp-list-detail-actions button")).find(item => item.textContent?.trim().startsWith("Actions"));
    if (!button) return;
    const openMenu = (event: MouseEvent) => {
      event.stopPropagation();
      document.querySelector(".whatsapp-list-actions-menu")?.remove();
      const menu = document.createElement("div");
      menu.className = "whatsapp-list-actions-menu";
      ["Export", "Export History", "Import History", "Manage Tags", "Block & Opt", "Edit Contact"].forEach(label => {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = label;
        option.onclick = () => menu.remove();
        menu.appendChild(option);
      });
      document.body.appendChild(menu);
      placeWhatsAppDropdown(menu, button, 228);
    };
    button.addEventListener("click", openMenu);
    return () => button.removeEventListener("click", openMenu);
  }, []);
  useEffect(() => {
    if (page === "Lists") return;
    const wireButtons = () => {
      document.querySelectorAll<HTMLButtonElement>(".whatsapp-list-detail-actions button").forEach(button => {
        if (button.dataset.axevioDropdownWired) return;
        const label = button.textContent?.trim() || "";
        if (!label.startsWith("Actions") && !label.startsWith("Import")) return;
        button.dataset.axevioDropdownWired = "true";
        button.addEventListener("click", event => {
          event.stopPropagation();
          document.querySelectorAll(".whatsapp-list-actions-menu,.whatsapp-list-import-menu").forEach(menu => menu.remove());
          const isActions = label.startsWith("Actions");
          const menu = document.createElement("div");
          menu.className = isActions ? "whatsapp-list-actions-menu" : "whatsapp-list-import-menu";
          menu.dataset.trigger = isActions ? "actions" : "import";
          const items = isActions ? ["Export", "Export History", "Import History", "Manage Tags", "Block & Opt", "Edit Contact"] : ["Import Contacts", "Import and Broadcast NEW"];
          items.forEach(item => {
            const option = document.createElement("button");
            option.type = "button";
            option.textContent = item;
            if (item.endsWith(" NEW")) { option.textContent = "Import and Broadcast "; const badge = document.createElement("b"); badge.textContent = "NEW"; option.appendChild(badge); }
            option.onclick = () => menu.remove();
            menu.appendChild(option);
          });
          const trigger = isActions ? "actions" : "import";
          const existing = document.querySelector<HTMLElement>(`.whatsapp-list-${trigger}-menu`);
          if (existing) { existing.remove(); return; }
          document.body.appendChild(menu);
          const width = isActions ? 228 : 198;
          placeWhatsAppDropdown(menu, button, width);
        });
      });
    };
    wireButtons();
    const observer = new MutationObserver(wireButtons);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (page === "Lists") return;
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest(".whatsapp-list-actions-menu,.whatsapp-list-import-menu,.whatsapp-list-detail-actions button")) return;
      document.querySelectorAll(".whatsapp-list-actions-menu,.whatsapp-list-import-menu").forEach(menu => menu.remove());
    };
    document.addEventListener("pointerdown", closeOutside, true);
    return () => document.removeEventListener("pointerdown", closeOutside, true);
  }, []);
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
      return <WhatsAppSegmentsPage />;
    case "Lists":
      return <WhatsAppContactListsWithDelete />;
    case "Campaign Reports":
      return <WhatsAppCampaignReportsPage />;
    case "Basic Automations":
      return <WhatsAppPageFrame title="Basic Automations" subtitle="Set up Welcome, Out of Office and Delayed Response messages."><WhatsAppBasicAutomationsView /></WhatsAppPageFrame>;
    case "Custom Auto Reply":
      return <WhatsAppCustomAutoRepliesPage />;
    case "Workflows":
      return <WhatsAppPageFrame title="Workflows" subtitle="Build multi-step WhatsApp chatbot flows." action="New Workflow"><div className="whatsapp-panel"><div className="whatsapp-workflow-banner"><strong>AI Intent Matching for your WhatsApp automations</strong><span>Understand customer messages and trigger the correct existing flow.</span></div></div><WhatsAppTable columns={["Trigger", "Action type", "Workflow name", "Conversation sent", "Created / Updated"]} rows={[["--", "Workflow", "Lead capture and follow-up", "0", "Today"], ["--", "Workflow", "Order processing and fulfillment", "0", "Today"], ["--", "Workflow", "Returns and refund management", "0", "Today"]]} /></WhatsAppPageFrame>;
    case "AI Intent Matching":
      return <WhatsAppIntentMatchingPage />;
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
