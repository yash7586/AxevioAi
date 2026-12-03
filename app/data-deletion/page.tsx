import type { Metadata } from "next";
import LegalFooter from "../legal-footer";

export const metadata: Metadata = {
  title: "Data Deletion Instructions | Axevio AI",
  description: "Instructions for removing Meta access and requesting deletion of information associated with Axevio AI.",
};

export default function DataDeletionPage() {
  return <main className="legal-page deletion-page" id="top">
    <header className="legal-header"><a className="legal-brand" href="/"><img src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><nav><a href="/privacy-policy">Privacy</a><a href="/terms-and-conditions">Terms</a><a className="legal-header-cta" href="/">Back to home <span>↗</span></a></nav></header>
    <section className="deletion-content"><span className="legal-eyebrow"><i/> DATA DELETION INSTRUCTIONS</span><h1>Your data,<br/><em>your choice.</em></h1><p className="deletion-lede">This page explains how to remove Meta access and what deletion means for the current Axevio AI demo.</p><div className="deletion-status"><span>NOW</span><p>This website does not currently offer Meta login, a WhatsApp connection, user accounts, or server-side message storage. The contact form is a local demo and does not transmit or retain submissions after the page closes. Axevio AI therefore has no Meta Platform data associated with this demo to delete.</p></div><div className="deletion-steps"><article><span>01</span><div><h2>Remove Axevio AI from Facebook</h2><p>If you previously authorized an Axevio AI app, open your Facebook account settings, go to <b>Apps and websites</b>, select the Axevio AI app, and choose <b>Remove</b>. This revokes the app’s Facebook authorization.</p></div></article><article><span>02</span><div><h2>Revoke business asset access</h2><p>For a business integration, review the app and partner access in Meta Business Settings and remove the relevant Axevio AI access or asset assignment.</p></div></article><article><span>03</span><div><h2>Request deletion from a live service</h2><p>If Axevio AI later launches a connected service that has received your data, submit a deletion request using that service’s verified privacy contact or in-product deletion control. The production service must provide a working request channel or HTTPS callback, verify the request, remove eligible data, and confirm completion. This demo does not yet implement that channel.</p></div></article></div><aside className="deletion-note"><b>For Meta app reviewers</b><p>This page is an instruction page for the current demo only. Before enabling a production Meta integration, configure and test the app’s data deletion callback or publish a monitored request method that matches the live data flow. Do not mark the app review complete until the request path works end to end.</p></aside><a className="deletion-policy-link" href="/privacy-policy">Read the Axevio AI Privacy Policy ↗</a></section>
    <LegalFooter/>
  </main>;
}
