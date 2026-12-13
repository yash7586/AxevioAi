"use client";

export const crmNavGroups = [
  { label: "OVERVIEW", items: ["CRM Dashboard", "Activities", "Notifications"] },
  { label: "SALES", items: ["Leads", "Contacts", "Accounts", "Deals", "Quotes", "Sales Orders"] },
  { label: "ACTIVITIES", items: ["Tasks", "Calls", "Meetings", "Calendar"] },
  { label: "AUTOMATION", items: ["Workflows", "Assignment Rules", "Approval Processes", "Blueprint", "Functions"] },
  { label: "REPORTS & INSIGHTS", items: ["Reports", "Dashboards", "Forecasts", "Sales Analytics"] },
  { label: "SETTINGS", items: ["Zoho CRM Accounts", "Users & Roles", "Custom Fields", "Integrations", "Import / Export"] },
] as const;

export const crmRouteByLabel: Record<string, string> = {
  "CRM Dashboard": "", Activities: "activities", Notifications: "notifications", Leads: "leads", Contacts: "contacts", Accounts: "accounts", Deals: "deals", Quotes: "quotes", "Sales Orders": "sales-orders", Tasks: "tasks", Calls: "calls", Meetings: "meetings", Calendar: "calendar", Workflows: "workflows", "Assignment Rules": "assignment-rules", "Approval Processes": "approval-processes", Blueprint: "blueprint", Functions: "functions", Reports: "reports", Dashboards: "dashboards", Forecasts: "forecasts", "Sales Analytics": "analytics", "Zoho CRM Accounts": "accounts-settings", "Users & Roles": "users-roles", "Custom Fields": "custom-fields", Integrations: "integrations", "Import / Export": "import-export",
};

function ZohoLogo({ size = 22 }: { size?: number }) { return <span className="zoho-crm-logo" style={{ fontSize: `${Math.max(14, size * 0.62)}px` }} aria-hidden="true"><span>zoho</span> <strong>CRM</strong></span>; }

function CrmFrame({ title, subtitle, action, children }: { title: string; subtitle: string; action?: string; children: React.ReactNode }) { return <div className="crm-page-content"><div className="crm-page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action && <button className="crm-primary-action">＋ {action}</button>}</div>{children}</div>; }

function CrmTable({ columns, empty = "No records found" }: { columns: string[]; empty?: string }) { return <div className="crm-table"><div className="crm-table-row crm-table-head">{columns.map((column) => <span key={column}>{column}</span>)}</div><div className="crm-table-empty"><strong>{empty}</strong><span>Records will appear here after Zoho CRM is connected.</span></div></div>; }

export function CrmPage({ page }: { page: string }) {
  if (page === "CRM Dashboard") return <CrmFrame title="CRM Dashboard" subtitle="Track your sales pipeline, activities and customer relationships."><div className="crm-metric-grid">{["Open Leads", "Active Deals", "Won This Month", "Tasks Due", "Pipeline Value", "Conversion Rate"].map((label) => <div className="crm-metric-card" key={label}><small>{label}</small><strong>0</strong><span>No data yet</span></div>)}</div><div className="crm-panel"><h2>Sales pipeline</h2><div className="crm-chart-placeholder">Connect Zoho CRM to see your pipeline and performance.</div></div></CrmFrame>;
  if (["Leads", "Contacts", "Accounts", "Deals", "Quotes", "Sales Orders"].includes(page)) return <CrmFrame title={page} subtitle={`Manage your ${page.toLowerCase()} in Zoho CRM.`} action={`New ${page === "Sales Orders" ? "Sales Order" : page.slice(0, -1)}`}><div className="crm-toolbar"><button className="selected">All {page}⌄</button><button>Owner⌄</button><button>Stage / Status⌄</button><button>Search {page.toLowerCase()}</button></div><CrmTable columns={[page === "Deals" ? "Deal name" : `${page.slice(0, -1)} name`, "Owner", "Status", "Last updated"]} /></CrmFrame>;
  if (["Activities", "Tasks", "Calls", "Meetings", "Calendar"].includes(page)) return <CrmFrame title={page} subtitle="Keep your customer-facing activities organized and on schedule." action={page === "Activities" ? "New Activity" : `New ${page.slice(0, -1)}`}><div className="crm-tabs"><button className="selected">Upcoming</button><button>Overdue</button><button>Completed</button></div><CrmTable columns={["Subject", "Related to", "Owner", "Due date", "Status"]} empty={`No ${page.toLowerCase()} yet`} /></CrmFrame>;
  if (["Workflows", "Assignment Rules", "Approval Processes", "Blueprint", "Functions"].includes(page)) return <CrmFrame title={page} subtitle="Automate and standardize your Zoho CRM processes." action={page === "Workflows" ? "New Workflow" : "Create New"}><div className="crm-info-banner"><strong>CRM automation.</strong> Connect Zoho CRM to create, test and activate automation rules.</div><CrmTable columns={["Name", "Status", "Created by", "Created / Updated"]} empty={`No ${page.toLowerCase()} yet`} /></CrmFrame>;
  if (["Reports", "Dashboards", "Forecasts", "Sales Analytics"].includes(page)) return <CrmFrame title={page} subtitle="Understand sales performance and make better decisions." action={page === "Reports" ? "New Report" : undefined}><div className="crm-metric-grid">{["Total records", "This month", "Won deals", "Pipeline value"].map((label) => <div className="crm-metric-card" key={label}><small>{label}</small><strong>0</strong><span>No data yet</span></div>)}</div><div className="crm-panel"><h2>Performance overview</h2><div className="crm-chart-placeholder">No analytics available yet.</div></div></CrmFrame>;
  return <CrmFrame title={page} subtitle="Configure Zoho CRM for your Axevio workspace."><div className="crm-panel"><div className="crm-settings-row"><ZohoLogo size={32} /><div><strong>Zoho CRM is not connected</strong><span>Connect an account to sync records and enable CRM features.</span></div><button className="crm-primary-action">Connect Zoho CRM</button></div></div></CrmFrame>;
}

export { ZohoLogo };
