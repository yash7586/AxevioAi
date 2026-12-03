"use client";

import { useState } from "react";

const tools = [
  { name: "WhatsApp", slug: "whatsapp", detail: "Conversations and follow-ups" },
  { name: "Calendly", slug: "calendly", detail: "Bookings and reminders" },
  { name: "Gmail", slug: "gmail", detail: "Inbox and email workflows" },
  { name: "Zoho", slug: "zoho", detail: "CRM updates and handoffs" },
];

const plans = [
  {
    number: "01",
    kicker: "A PLACE TO BEGIN",
    name: "One workflow",
    description: "Start with the repetitive handoff your team wants to make easier.",
    scope: "One clear handoff",
    points: ["Choose a workflow worth improving", "Map its trigger and next step", "Connect the tools it needs"],
    className: "pricing-plan-single",
  },
  {
    number: "02",
    kicker: "MOST CONNECTED",
    name: "Across your tools",
    description: "Move a customer request from first message to booking and follow-up.",
    scope: "A connected journey",
    points: ["Link WhatsApp and Calendly", "Send details through Gmail", "Keep Zoho records in sync"],
    className: "pricing-plan-connected",
  },
  {
    number: "03",
    kicker: "MADE TO FIT",
    name: "Your operations",
    description: "Shape several handoffs around how your team actually works.",
    scope: "Tailored scope",
    points: ["Map the workflows that matter", "Add team review where it helps", "Plan around your existing tools"],
    className: "pricing-plan-custom",
  },
];

const comparisonRows = [
  ["Good place to start", "One repetitive task", "A customer journey", "Several team handoffs"],
  ["Connected tools", "Choose what the task needs", "WhatsApp · Calendly · Gmail · Zoho", "Shaped around your setup"],
  ["Workflow design", "Trigger to next step", "Message to booking to follow-up", "Mapped across your process"],
  ["Team involvement", "Review points if needed", "Review points if needed", "Designed with your team"],
];

const faqs = [
  { question: "How is a quote worked out?", answer: ["We scope the tools, handoffs, and review steps involved, then prepare a quote around the workflow you want to build."] },
  { question: "Can I start with one automation?", answer: ["Yes. Start with one repetitive handoff, then decide with your team what is useful to connect next."] },
  { question: "Can one workflow include multiple apps?", answer: ["Yes. A workflow can connect WhatsApp, Calendly, Gmail, and Zoho so the right details move between steps."] },
  { question: "Will our team still review messages?", answer: ["Review and approval points can be included wherever your team needs to make a decision."] },
];

function ToolIcon({ name }: { name: string }) {
  const tool = tools.find((item) => item.name === name)!;
  return <span className={`service-mark ${tool.slug}`} aria-label={tool.name}><img src={`/brand-icons/${tool.slug}.svg`} alt="" /></span>;
}

function PricingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header pricing-header"><div className="nav-inner">
    <a className="brand" href="/#top" aria-label="Axevio AI home"><img className="site-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a>
    <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
      <a href="/#services" onClick={() => setMenuOpen(false)}>Services</a><a href="/how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="/#integrations" onClick={() => setMenuOpen(false)}>Integrations</a><a href="/pricing" aria-current="page" onClick={() => setMenuOpen(false)}>Pricing</a><a href="/#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
    </nav>
    <div className="nav-actions"><a className="login" href="/contact">Contact</a><a className="button button-dark nav-cta" href="/sign-up">Sign up <span>↗</span></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button></div>
  </div></header>;
}

function PricingFooter() {
  const groups = [
    { title: "Explore", links: [["Services", "/#services"], ["How it works", "/how-it-works"], ["Pricing", "/pricing"], ["FAQs", "/#faq"]] },
    { title: "Automations", links: [["WhatsApp", "/how-it-works/whatsapp"], ["Calendly", "/how-it-works/calendly"], ["Gmail", "/how-it-works/gmail"], ["Zoho", "/how-it-works/zoho"]] },
    { title: "Get started", links: [["Talk to our team", "/contact"], ["Contact", "/contact"]] },
    { title: "Legal", links: [["About", "/about"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms-and-conditions"], ["Data deletion", "/data-deletion"]] },
  ];
  return <footer className="pricing-footer"><div className="footer-shell">
    <div className="footer-products"><div className="footer-kicker">Automation, connected</div><div className="footer-product-grid">{tools.map((tool) => <a className="footer-product-card" href={`/how-it-works/${tool.slug}`} key={tool.slug}><div className={`footer-product-visual ${tool.slug}-visual`}><ToolIcon name={tool.name} /></div><div className="footer-product-content"><h3>{tool.name} automation</h3><p>{tool.detail}, connected to the tools your team already uses.</p><span className="footer-product-link">Explore workflow <span>↗</span></span></div></a>)}</div></div>
    <div className="footer-links-grid">{groups.map((group) => <div className="footer-links-column" key={group.title}><h4>{group.title}</h4><div className="footer-links-list">{group.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div></div>)}</div>
    <div className="footer-meta"><a className="footer-wordmark" href="/#top" aria-label="Axevio AI home"><img src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><div className="footer-meta-bottom"><span>© 2026 Axevio AI</span><div className="footer-legal"><a href="/terms-and-conditions">Terms</a><a href="/privacy-policy">Privacy</a><a href="/data-deletion">Data deletion</a></div></div></div>
  </div></footer>;
}

export default function PricingClient() {
  const [weeklyTasks, setWeeklyTasks] = useState(18);
  const [minutesPerTask, setMinutesPerTask] = useState(8);
  const [selectedFaq, setSelectedFaq] = useState(0);
  const hoursBack = Math.round((weeklyTasks * minutesPerTask * 4.33) / 60);

  return <main id="top" className="pricing-page">
    <PricingHeader />
    <section className="pricing-hero">
      <span className="eyebrow">PRICING, BUILT AROUND YOUR PROCESS</span>
      <h1>Clearer workflows.<br /><em>A scope that fits.</em></h1>
      <p>Every team has a different handoff. Start with the one you want to improve and we’ll shape the right workflow around your tools.</p>
      <a className="pricing-text-link" href="#plans">Explore workflow scopes <span>↓</span></a>
      <div className="pricing-hero-tools" aria-label="Supported tools">{tools.map((tool) => <span className={`pricing-tool-chip ${tool.slug}`} key={tool.slug}><ToolIcon name={tool.name} />{tool.name}</span>)}</div>
    </section>

    <section className="pricing-plans-section" id="plans" aria-labelledby="plans-title">
      <div className="pricing-section-intro"><span className="eyebrow">START WITH WHAT YOU NEED</span><h2 id="plans-title">One small win.<br /><em>Room to grow.</em></h2><p>These are starting points for a conversation. Your quote is shaped around the tools and handoffs in your process.</p></div>
      <div className="pricing-plan-grid">{plans.map((plan) => <article className={`pricing-plan ${plan.className}`} key={plan.number}>
        <div className="pricing-plan-top"><span className="pricing-plan-number">{plan.number}</span><span className="pricing-plan-kicker">{plan.kicker}</span></div>
        <h3>{plan.name}</h3><p className="pricing-plan-description">{plan.description}</p>
        <div className="pricing-custom-price"><strong>Custom quote</strong><span>scoped to your workflow</span></div>
        <div className="pricing-plan-scope"><span className="eyebrow">A GOOD FIT FOR</span><b>{plan.scope}</b></div>
        <ul>{plan.points.map((point) => <li key={point}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-9" /></svg>{point}</li>)}</ul>
        <a className="pricing-plan-cta" href="/contact">Talk through this scope <span>↗</span></a>
        {plan.className === "pricing-plan-connected" && <svg className="pricing-plan-doodle" viewBox="0 0 100 80" aria-hidden="true"><path d="M8 57c16-30 26-30 40-8s24 22 44-20"/><path d="m80 24 12 5-8 10"/></svg>}
      </article>)}</div>
      <p className="pricing-note"><span>↗</span> We’ll confirm the scope and quote with you before work begins.</p>
    </section>

    <section className="pricing-compare-section" aria-labelledby="compare-title">
      <div className="pricing-compare-heading"><span className="eyebrow">A QUICK SIDE-BY-SIDE</span><h2 id="compare-title">Compare workflow<br /><em>starting points.</em></h2><p>Each scope is a conversation starter. We’ll shape the details around your tools and team.</p></div>
      <div className="pricing-compare-wrap"><table className="pricing-compare-table"><thead><tr><th scope="col">Your workflow</th><th scope="col">One workflow</th><th scope="col">Across your tools</th><th scope="col">Your operations</th></tr></thead><tbody>{comparisonRows.map((row) => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div>
    </section>

    <section className="pricing-estimator-section" aria-labelledby="estimator-title"><div className="pricing-estimator-copy"><span className="eyebrow">A SIMPLE WORKFLOW ESTIMATE</span><h2 id="estimator-title">How much time<br /><em>could flow back?</em></h2><p>Use your own numbers to estimate the time spent repeating a task. This is an illustration, not a guaranteed outcome.</p><div className="pricing-estimator-footnote">Estimated from 4.33 weeks per month.</div></div><div className="pricing-estimator-card">
      <label className="pricing-range-label" htmlFor="weekly-tasks"><span>Times your team repeats this each week</span><b>{weeklyTasks}<small> / week</small></b></label><input id="weekly-tasks" type="range" min="1" max="100" value={weeklyTasks} onChange={(event) => setWeeklyTasks(Number(event.target.value))} />
      <label className="pricing-range-label" htmlFor="minutes-task"><span>Minutes spent each time</span><b>{minutesPerTask}<small> min</small></b></label><input id="minutes-task" type="range" min="1" max="60" value={minutesPerTask} onChange={(event) => setMinutesPerTask(Number(event.target.value))} />
      <div className="pricing-hours-result"><span>Estimated time spent on this task</span><strong>{hoursBack}<small> hours / month</small></strong><div className="pricing-hours-line"><i style={{ width: `${Math.min((hoursBack / 433) * 100, 100)}%` }} /></div></div>
      <a href="/contact" className="pricing-result-link">Map this workflow <span>↗</span></a>
    </div></section>

    <section className="faq-section pricing-faq-section" id="pricing-faq"><div className="faq-heading"><span className="eyebrow">PRICING FAQS</span><h2>You might <em>be wondering.</em></h2></div>
      <div className="faq-card"><div className="faq-questions"><h3>Questions</h3><div className="faq-question-list" role="tablist" aria-label="Pricing frequently asked questions">{faqs.map(({ question }, index) => <button className={`faq-question ${selectedFaq === index ? "faq-question-active" : ""}`} id={`pricing-faq-tab-${index}`} role="tab" aria-selected={selectedFaq === index} aria-controls="pricing-faq-answer-panel" key={question} onClick={() => setSelectedFaq(index)}><span>{question}</span><i aria-hidden="true">↗</i></button>)}</div></div>
        <div className="faq-answer" id="pricing-faq-answer-panel" role="tabpanel" aria-labelledby={`pricing-faq-tab-${selectedFaq}`}><h3>Answer</h3><h4>{faqs[selectedFaq].question}</h4><div className="faq-answer-copy" aria-live="polite">{faqs[selectedFaq].answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><a className="faq-contact-link" href="/contact">Have another question? <span>Talk to Axevio AI ↗</span></a></div>
      </div>
    </section>

    <section className="pricing-bottom-cta"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Let’s map your<br /><em>next handoff.</em></h2></div><a className="button button-dark" href="/contact">Plan a workflow <span>↗</span></a><svg viewBox="0 0 140 100" aria-hidden="true"><path d="M8 70C35 13 65 9 74 48s28 47 58-13"/><path d="m114 31 18 3-11 14"/></svg></section>
    <PricingFooter />
  </main>;
}
