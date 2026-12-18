"use client";

import { useEffect, useState } from "react";
import { dashboardRouteByLabel, navGroups, WorkspaceIcon } from "./dashboard-page";

export default function WorkspaceMainSidebar({ active }: { active: "WhatsApp" | "Gmail" | "CRM" }) {
  const [collapsed, setCollapsed] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.dataset.axevioSidebar = collapsed ? "collapsed" : "expanded";
    return () => { delete document.body.dataset.axevioSidebar; };
  }, [collapsed]);

  useEffect(() => {
    const open = openMobileMainSidebar;
    window.addEventListener("axevio:open-main-sidebar", open);
    return () => window.removeEventListener("axevio:open-main-sidebar", open);
  }, []);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (!window.matchMedia("(max-width: 1000px)").matches) return;
      const target = event.target as Element | null;
      if (target?.closest(".workspace-main-sidebar, .workspace-whatsapp-sidebar, .workspace-gmail-sidebar, .workspace-crm-sidebar, .mobile-main-sidebar-trigger")) return;
      setMobileOpen(false);
      window.dispatchEvent(new Event("axevio:close-channel-sidebar"));
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [mobileOpen]);

  function toggleSidebar() {
    setCollapsed((value) => {
      const next = !value;
      window.localStorage.setItem("axevio-main-sidebar-collapsed", String(next));
      return next;
    });
  }

  function openChannel(path: string) {
    window.localStorage.setItem("axevio-main-sidebar-collapsed", "true");
    window.location.assign(path);
  }

  function openMobileMainSidebar() {
    setCollapsed(false);
    setMobileOpen(true);
    window.localStorage.setItem("axevio-main-sidebar-collapsed", "false");
    window.dispatchEvent(new Event("axevio:close-channel-sidebar"));
  }

  return <><button className="mobile-main-sidebar-trigger" type="button" onClick={openMobileMainSidebar} aria-label="Open main menu">☰</button><aside className={`workspace-sidebar workspace-main-sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "is-mobile-main-open" : ""}`}>
    <div className="workspace-brand"><img className="workspace-company-logo" src="/axevio-mark.png" alt="" /><span className="workspace-brand-name">Axevio</span><button className="workspace-collapse-button" type="button" onClick={() => { setMobileOpen(false); toggleSidebar(); }} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}><svg className="workspace-collapse-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={collapsed ? "M10 6L16 12L10 18M4 6L10 12L4 18" : "M14 6L8 12L14 18M20 6L14 12L20 18"} /></svg></button></div>
    <nav>{navGroups.map((group) => <div className="workspace-nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([icon, label]) => <button className={active === label ? "active" : ""} type="button" key={label} onClick={() => { setMobileOpen(false); if (label === "WhatsApp") openChannel("/dashboard/whatsapp"); else if (label === "Gmail") openChannel("/dashboard/gmail"); else if (label === "CRM") openChannel("/dashboard/crm"); else openChannel(`/dashboard/${dashboardRouteByLabel[label] ?? "home"}`); }}><span><WorkspaceIcon name={icon} /></span>{label}</button>)}</div>)}</nav>
    <div className="workspace-user-profile"><div className="workspace-profile-image" aria-hidden="true">YR</div><div className="workspace-profile-copy"><strong>Yash Raj</strong><small>demo@axevio.ai</small></div><button className="workspace-logout-button" type="button" onClick={() => window.location.assign("/sign-in")} aria-label="Log out" title="Log out"><svg className="workspace-logout-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M9 12h12" /></svg></button></div>
  </aside></>;
}
