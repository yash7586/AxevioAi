"use client";

type GmailPageName =
  | "Inbox" | "Sent" | "Drafts" | "Scheduled" | "Archived" | "Trash / Spam"
  | "Email Templates" | "Auto Replies" | "Email Workflows" | "Follow-ups / Sequences" | "Rules & Filters"
  | "Email Campaigns" | "Contacts / Lists" | "Campaign Reports"
  | "Email Analytics" | "Gmail Accounts" | "Signatures" | "Sending Preferences" | "Integrations";

export const gmailNavGroups = [
  { label: "MAILBOX", items: ["Inbox", "Sent", "Drafts", "Scheduled", "Archived", "Trash / Spam"] },
  { label: "AUTOMATION", items: ["Email Templates", "Auto Replies", "Email Workflows", "Follow-ups / Sequences", "Rules & Filters"] },
  { label: "CAMPAIGNS", items: ["Email Campaigns", "Contacts / Lists", "Campaign Reports"] },
  { label: "INSIGHTS", items: ["Email Analytics"] },
  { label: "SETTINGS", items: ["Gmail Accounts", "Signatures", "Sending Preferences", "Integrations"] },
] as const;

export const gmailRouteByLabel: Record<string, string> = {
  Inbox: "", Sent: "sent", Drafts: "drafts", Scheduled: "scheduled", Archived: "archived", "Trash / Spam": "trash-spam",
  "Email Templates": "templates", "Auto Replies": "auto-replies", "Email Workflows": "workflows", "Follow-ups / Sequences": "sequences", "Rules & Filters": "rules",
  "Email Campaigns": "campaigns", "Contacts / Lists": "contacts", "Campaign Reports": "campaign-reports", "Email Analytics": "analytics",
  "Gmail Accounts": "accounts", Signatures: "signatures", "Sending Preferences": "sending", Integrations: "integrations",
};

const mailRows = [
  ["Acme team", "Project update and next steps", "Today, 10:32 AM"],
  ["Google Calendar", "Your upcoming events", "Yesterday"],
  ["Axevio Support", "Welcome to your workspace", "Dec 12"],
];

function EmptyTable({ columns, empty = "No emails found" }: { columns: string[]; empty?: string }) {
  return <div className="gmail-table"><div className="gmail-table-row gmail-table-head">{columns.map((column) => <span key={column}>{column}</span>)}</div><div className="gmail-table-empty"><strong>{empty}</strong><span>Your Gmail data will appear here when the account is connected.</span></div></div>;
}

function MailTable() {
  return <div className="gmail-table"><div className="gmail-table-row gmail-table-head"><span>From</span><span>Subject</span><span>Date</span></div>{mailRows.map((row) => <div className="gmail-table-row" key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div>;
}

export function GmailPage({ page }: { page: string }) {
  const title = page as GmailPageName;
  if (["Inbox", "Sent", "Drafts", "Scheduled", "Archived", "Trash / Spam"].includes(page)) {
    return <GmailFrame title={title} subtitle={page === "Inbox" ? "Manage customer emails and keep your team in sync." : `View and manage your ${page.toLowerCase()} emails.`} action={page === "Inbox" ? "Compose" : undefined}><div className="gmail-toolbar"><button className="selected">All mail⌄</button><button>Unread⌄</button><button>Labels⌄</button><button>Search emails</button></div><MailTable /></GmailFrame>;
  }
  if (page === "Email Analytics") return <GmailFrame title="Email Analytics" subtitle="Measure delivery, engagement and replies across your Gmail activity."><div className="gmail-metric-grid">{["Emails sent", "Delivered", "Opened", "Replied", "Bounced", "Average response time"].map((label) => <div className="gmail-metric-card" key={label}><small>{label}</small><strong>0</strong><span>No data yet</span></div>)}</div><div className="gmail-panel"><h2>Engagement over time</h2><div className="gmail-chart-placeholder">Connect Gmail to start seeing email performance.</div></div></GmailFrame>;
  if (page === "Gmail Accounts") return <GmailFrame title="Gmail Accounts" subtitle="Connect and manage the Gmail accounts used by your workspace." action="Connect Gmail"><div className="gmail-account-card"><div className="gmail-account-mark">G</div><div><strong>No Gmail account connected</strong><span>Connect a Gmail account to send emails, sync conversations and run automations.</span></div><button className="gmail-primary-action">Connect Gmail</button></div></GmailFrame>;
  if (page === "Email Campaigns") return <GmailFrame title="Email Campaigns" subtitle="Create and manage targeted email campaigns." action="New Campaign"><div className="gmail-tabs"><button className="selected">All campaigns</button><button>Drafts</button><button>Scheduled</button><button>Completed</button></div><EmptyTable columns={["Campaign name", "Status", "Recipients", "Created / Updated"]} /></GmailFrame>;
  if (page === "Campaign Reports") return <GmailFrame title="Campaign Reports" subtitle="Review delivery, open and click performance for your campaigns." action="Generate Report"><div className="gmail-panel"><h2>Report delivery</h2><p>Generate a report and receive complete campaign data by email.</p><div className="gmail-setting-row"><span>Report email</span><strong>demo@axevio.ai</strong><button className="gmail-outline-action">Generate</button></div></div></GmailFrame>;
  if (page === "Contacts / Lists") return <GmailFrame title="Contacts & Lists" subtitle="Organize recipients for campaigns and follow-up sequences." action="Create List"><EmptyTable columns={["List name", "Contacts", "Last updated"]} empty="No contact lists yet" /></GmailFrame>;
  if (["Email Templates", "Auto Replies", "Email Workflows", "Follow-ups / Sequences", "Rules & Filters"].includes(page)) return <GmailFrame title={title} subtitle={page === "Email Workflows" ? "Build multi-step email automations." : "Create reusable rules and automations for your Gmail account."} action={page === "Email Workflows" ? "New Workflow" : page === "Email Templates" ? "New Template" : "Create New Rule"}><div className="gmail-info-banner"><strong>Automate your Gmail work.</strong> Connect an account to create, test and activate this module.</div><EmptyTable columns={[page === "Email Workflows" ? "Workflow name" : "Name", "Status", "Created / Updated"]} empty={`No ${page.toLowerCase()} yet`} /></GmailFrame>;
  return <GmailFrame title={title} subtitle="Configure how Gmail works with your Axevio workspace."><div className="gmail-panel"><h2>{title}</h2><p>These settings will be available after a Gmail account is connected.</p><div className="gmail-setting-row"><span>Current status</span><strong>Not connected</strong><button className="gmail-outline-action">Connect Gmail</button></div></div></GmailFrame>;
}

function GmailFrame({ title, subtitle, action, children }: { title: string; subtitle: string; action?: string; children: React.ReactNode }) {
  return <div className="gmail-page-content"><div className="gmail-page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action && <button className="gmail-primary-action">＋ {action}</button>}</div>{children}</div>;
}
