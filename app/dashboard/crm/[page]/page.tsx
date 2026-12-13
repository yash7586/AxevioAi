"use client";

import { useParams } from "next/navigation";
import { CrmPage, crmRouteByLabel } from "../crm-pages";

export default function CrmModulePage() { const params = useParams<{ page: string }>(); const page = Object.entries(crmRouteByLabel).find(([, route]) => route === params.page)?.[0] ?? "CRM Dashboard"; return <CrmPage page={page} />; }
