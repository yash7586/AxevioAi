"use client";

import { useState } from "react";
import { automationArticles, automationIcon } from "./automations";

export default function HowItWorksStory() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="how-story how-index" id="top">
    <header className="site-header how-story-header"><div className="nav-inner"><a className="brand" href="/#top" aria-label="Axevio AI home"><img className="how-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}><a href="/#services" onClick={() => setMenuOpen(false)}>Services</a><a href="/how-it-works" aria-current="page" onClick={() => setMenuOpen(false)}>How it works</a><a href="/pricing" onClick={() => setMenuOpen(false)}>Pricing</a><a href="/#integrations" onClick={() => setMenuOpen(false)}>Integrations</a><a href="/#faq" onClick={() => setMenuOpen(false)}>FAQs</a></nav><div className="nav-actions"><a className="button button-dark nav-cta" href="/sign-up">Sign up <span>↗</span></a><button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button></div></div></header>
    <section className="how-index-hero"><span className="eyebrow">THE AXEVIO AI FIELD GUIDE</span><h1>Four automations.<br /><em>One thoughtful journey.</em></h1><p>Explore how each connection can make a customer handoff feel clearer. Choose an automation to read the full story.</p><div className="how-index-route">FROM FIRST HELLO <i /> TO FOLLOW-THROUGH</div></section>
    <section className="how-index-grid" aria-label="Automation articles">{automationArticles.map((article,index)=><a className={`how-index-card how-index-card-${index+1}`} href={`/how-it-works/${article.slug}`} key={article.slug}>
      <span className="how-index-card-top"><span>{article.number} <i /> {article.eyebrow}</span><b aria-hidden="true">↗</b></span>
      <div className={`how-index-icon ${article.slug}`}><img src={automationIcon(article.slug)} alt="" /></div>
      <h2>{article.name}<br /><em>{article.title.split(" ").slice(0,3).join(" ")}…</em></h2>
      <p>{article.summary}</p>
      <span className="how-index-read">Read the story <b>↗</b></span>
      <svg className="how-index-doodle" viewBox="0 0 120 90" fill="none" aria-hidden="true"><path d="M9 61c22-38 40-41 55-19 13 18 24 19 46-7"/><path d="m98 35 14 1-8 13"/><path d="M20 20c8-8 15-8 21 0"/></svg>
    </a>)}</section>
    <section className="how-index-end"><div className="how-index-end-inner"><span>ONE TEAM. FOUR CONNECTED TOOLS.</span><p>Start with the handoff you want to improve.</p><a href="/contact">Talk through a workflow <b>↗</b></a></div></section>
    <footer className="how-story-footer"><a className="brand" href="/#top"><img className="how-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><p>Connected workflows, made for real teams.</p><div><a href="/pricing">Pricing</a><a href="/#faq">FAQs</a><a href="/contact">Talk to our team</a><a href="/about">About</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms-and-conditions">Terms &amp; Conditions</a><a href="/data-deletion">Data deletion</a></div><small>© 2026 Axevio AI</small></footer>
  </main>;
}
