"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { MainModulePage } from "../main-pages";
import { dashboardRouteByLabel } from "../dashboard-page";

function MainModuleRoute() {
  const params = useParams<{ page: string }>();
  const label = Object.entries(dashboardRouteByLabel).find(([, route]) => route === params.page)?.[0] ?? "Dashboard";
  return <MainModulePage page={label} />;
}

export default function MainModulePageRoute() { return <Suspense fallback={<div className="workspace-page" aria-busy="true" />}><MainModuleRoute /></Suspense>; }
