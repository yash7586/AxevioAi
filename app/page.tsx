"use client";

import { useState } from "react";

const services = [
  { name: "WhatsApp", className: "whatsapp", detail: "Conversations and follow-ups" },
  { name: "Calendly", className: "calendly", detail: "Bookings and reminders" },
  { name: "Gmail", className: "gmail", detail: "Inbox and email workflows" },
  { name: "Zoho", className: "zoho", detail: "CRM updates and handoffs" },
];

const faqItems = [
  { question: "What can Axevio AI automate?", answer: ["Axevio AI connects WhatsApp, Calendly, Gmail, and Zoho so information can move across the tools your team uses.", "We start with a repetitive handoff and map the trigger, the steps, and the outcome around your process."] },
  { question: "Can you connect the tools we already use?", answer: ["We focus on WhatsApp, Calendly, Gmail, and Zoho.", "Tell us how your team uses them and we can map a workflow around those tools."] },
  { question: "Can an automation include more than one app?", answer: ["Yes. A workflow can connect multiple supported apps.", "For example, a WhatsApp request can lead to a Calendly booking, a Gmail confirmation, and an updated Zoho record."] },
  { question: "Will our team still be able to review messages?", answer: ["Yes. Workflows can include review or approval steps wherever your team needs to make a decision.", "We plan those handoffs into the process so people stay involved at the right moments."] },
  { question: "How do we get started?", answer: ["Tell us about a repetitive task your team wants to improve.", "We will map its trigger, actions, and handoffs, then plan a workflow around the tools you use."] },
];

const stylePoints = [
  ["Start with a real workflow", "Choose a repetitive task worth improving."],
  ["Connect the right steps", "Keep details moving across your tools."],
  ["Keep people in the loop", "Add review points wherever they matter."],
];

const footerGroups = [
  { title: "Explore", links: [["Services", "#services"], ["How it works", "/how-it-works"], ["Pricing", "/pricing"], ["Integrations", "#integrations"], ["FAQs", "#faq"]] },
  { title: "Automations", links: [["WhatsApp", "/how-it-works/whatsapp"], ["Calendly", "/how-it-works/calendly"], ["Gmail", "/how-it-works/gmail"], ["Zoho", "/how-it-works/zoho"]] },
  { title: "Get started", links: [["Talk to our team", "/contact"], ["Team", "/team"], ["Contact", "/contact"]] },
  { title: "Legal", links: [["About", "/about"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms-and-conditions"], ["Data deletion", "/data-deletion"]] },
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Axevio AI home"><img className="site-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a>;
}

function AxevioHeroAnimation() {
  const flowSteps = [
    { service: "WhatsApp", title: "New request", detail: "Conversation received", status: "Received" },
    { service: "Calendly", title: "Find a time", detail: "Booking options shared", status: "Booked" },
    { service: "Gmail", title: "Send the details", detail: "Confirmation sent", status: "Sent" },
    { service: "Zoho", title: "Update the record", detail: "Customer details synced", status: "Synced" },
  ];
  return <div className="hero-flow-animation" role="img" aria-label="A customer request moves from WhatsApp to a Calendly booking, Gmail confirmation, and Zoho CRM update">
    <div className="hero-flow-trigger hero-flow-trigger-trial"><span className="hero-trigger-mark" aria-hidden="true">7</span><span><small>TRY AXEVIO AI</small><b>7-day trial period</b></span><i aria-hidden="true">↗</i></div>
    <svg className="hero-flow-route hero-flow-route-desktop" viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none" aria-hidden="true"><path className="hero-flow-route-base" d="M44 60 C150 60 160 42 250 60 S410 78 500 60 S660 42 750 60 S870 60 956 60"/><path className="hero-flow-route-draw" pathLength="100" d="M44 60 C150 60 160 42 250 60 S410 78 500 60 S660 42 750 60 S870 60 956 60"/><circle className="hero-flow-cursor" r="5"><animateMotion dur="3.3s" begin=".18s" fill="freeze" calcMode="spline" keySplines=".2 .7 .25 1" keyTimes="0;1" path="M44 60 C150 60 160 42 250 60 S410 78 500 60 S660 42 750 60 S870 60 956 60"/></circle></svg>
    <svg className="hero-flow-route hero-flow-route-mobile" viewBox="0 0 100 420" preserveAspectRatio="none" fill="none" aria-hidden="true"><path className="hero-flow-route-base" d="M50 8 C48 67 52 76 50 132 S48 206 50 268 S52 345 50 412"/><path className="hero-flow-route-draw" pathLength="100" d="M50 8 C48 67 52 76 50 132 S48 206 50 268 S52 345 50 412"/><circle className="hero-flow-cursor" r="3.2"><animateMotion dur="3.3s" begin=".18s" fill="freeze" calcMode="spline" keySplines=".2 .7 .25 1" keyTimes="0;1" path="M50 8 C48 67 52 76 50 132 S48 206 50 268 S52 345 50 412"/></circle></svg>
    <div className="hero-flow-steps">{flowSteps.map((step, index) => <article className={`hero-flow-step hero-flow-step-${index + 1}`} key={step.service}>
      <div className="hero-flow-step-top"><span>0{index + 1}</span><i /></div>
      <div className="hero-flow-step-main"><ServiceIcon service={step.service} /><span><b>{step.title}</b><small>{step.detail}</small></span></div>
      <span className="hero-flow-status">{step.status}</span>
    </article>)}</div>
  </div>;
}

function ServiceIcon({ service }: { service: string }) {
  const item = services.find((entry) => entry.name === service)!;
  return <span className={`service-mark ${item.className}`} aria-label={item.name}><img src={`/brand-icons/${item.className}.svg`} alt="" /></span>;
}

function SiteFooter() {
  return <footer id="footer"><div className="footer-shell">
    <div className="footer-products"><div className="footer-kicker">Automation, connected</div><div className="footer-product-grid">
      {services.map((service) => <a className="footer-product-card" href={`/how-it-works/${service.name.toLowerCase()}`} key={service.name}>
        <div className={`footer-product-visual ${service.className}-visual`}><ServiceIcon service={service.name} /></div>
        <div className="footer-product-content"><h3>{service.name} automation</h3><p>{service.detail}, connected to the tools your team already uses.</p><span className="footer-product-link">Explore workflow <span>↗</span></span></div>
      </a>)}
    </div></div>
    <div className="footer-links-grid">{footerGroups.map((group) => <div className="footer-links-column" key={group.title}><h4>{group.title}</h4><div className="footer-links-list">{group.links.map(([label, href]) => <a className={label === "Team" ? "footer-team-link" : undefined} key={label} href={href}>{label}{label === "Team" && <span aria-hidden="true">↗</span>}</a>)}</div></div>)}</div>
    <div className="footer-meta"><a className="footer-wordmark" href="#top" aria-label="Axevio AI home"><img src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><div className="footer-meta-bottom"><span>© 2026 Axevio AI</span><div className="footer-legal"><a href="/terms-and-conditions">Terms</a><a href="/privacy-policy">Privacy</a><a href="/data-deletion">Data deletion</a></div></div></div>
  </div></footer>;
}

export default function Home() {
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  return <main id="top">
    <header className="site-header"><div className="nav-inner"><Brand /><nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
      <a href="#services" onClick={() => setMenuOpen(false)}>Services <span>⌄</span></a><a href="/how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="/pricing" onClick={() => setMenuOpen(false)}>Pricing</a><a href="#integrations" onClick={() => setMenuOpen(false)}>Integrations <span>⌄</span></a><a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
    </nav><div className="nav-actions"><a className="login" href="/contact">Contact</a><a className="button button-dark nav-cta" href="/sign-up">Sign up <span>↗</span></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button></div></div></header>

    <section className="hero"><div className="hero-glow" /><div className="hero-copy"><div className="eyebrow"><span className="sparkle">✳</span> AXEVIO AI <i /> AUTOMATION</div><h1>Make work flow.<br /><em>Automatically.</em></h1><p>Connect WhatsApp, Calendly, Gmail, and Zoho to keep conversations, bookings, and customer records moving together.</p><a className="button button-dark hero-button" href="#services">Explore what you can automate <span>↗</span></a><div className="platforms"><span>Connected workflows</span>{services.map((service) => <b key={service.name}><ServiceIcon service={service.name} />{service.name}</b>)}</div></div><div className="hero-art"><AxevioHeroAnimation /></div></section>

    <section className="trusted" id="integrations"><div className="partner-strip" aria-label="Our partners"><span className="partner-kicker">IN PARTNERSHIP WITH</span><div className="partner-logos"><div className="partner-logo partner-google"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.5H5.8v5.3C9.2 39.4 16 44 24 44Z"/><path fill="#FBBC05" d="M12.6 27.4a12 12 0 0 1 0-6.8v-5.3H5.8a20 20 0 0 0 0 17.4l6.8-5.3Z"/><path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6 29.5 4 24 4 16 4 9.2 8.6 5.8 15.3l6.8 5.3c1.6-4.9 6.1-8.5 11.4-8.5Z"/></svg><span>Google</span></div><div className="partner-logo partner-meta"><img src="/brand-icons/meta.svg" alt="Meta" /></div></div></div><p>Bring your everyday tools into one connected workflow</p><div className="logos">{services.map((service) => <span className={`service-logo ${service.className}-logo`} key={service.name}><ServiceIcon service={service.name} />{service.name}</span>)}</div></section>

    <section className="speed-section" id="services"><div className="workflow-layout">
      <div className="workflow-intro"><span className="eyebrow">LESS BUSYWORK, BETTER HANDOFFS</span><h2>One workflow.<br />Four connected tools.</h2><p>Move a customer request from first message to booked time, inbox follow-up, and an up-to-date CRM record.</p>
        <div className="workflow-trigger"><span className="workflow-label">STARTS WITH</span><div className="workflow-message"><ServiceIcon service="WhatsApp" /><span><b>“Can I book a consultation?”</b><small>New WhatsApp message</small></span><i className="workflow-dot" /></div></div>
      </div>
      <div className="workflow-panel"><div className="workflow-tabs"><span className="workflow-tab-active">Workflow</span><i>••</i><span>Handoff</span><i>••</i><span>Sync</span></div>
        <div className="workflow-steps">
          <div className="workflow-step"><span className="step-number">01</span><ServiceIcon service="Calendly" /><span className="workflow-step-copy"><b>Find a time</b><small>Share booking options</small></span><span className="step-status">Active</span></div>
          <div className="workflow-step"><span className="step-number">02</span><ServiceIcon service="Gmail" /><span className="workflow-step-copy"><b>Send the details</b><small>Confirm by email</small></span><span className="step-status">Draft</span></div>
          <div className="workflow-step"><span className="step-number">03</span><ServiceIcon service="Zoho" /><span className="workflow-step-copy"><b>Update the record</b><small>Keep your CRM in sync</small></span><span className="step-status">Automated</span></div>
        </div>
        <div className="workflow-panel-footer"><div className="workflow-finish-copy"><b>Ready for your team</b><span>One clear handoff. No copy-paste loop.</span></div><div className="workflow-platform-chips">{services.map((service) => <span className={`workflow-platform-chip ${service.className}`} key={service.name}><ServiceIcon service={service.name} />{service.name}</span>)}</div></div>
      </div>
    </div>
    </section>

    <section className="how-section" id="how-it-works"><div className="section-heading"><span className="eyebrow">BUILT AROUND YOUR PROCESS</span><h2>From first contact<br />to follow-through.</h2><p>Start with the repetitive work. Connect the steps. Keep your team in control.</p></div><div className="feature-grid">
      <article className="feature-card feature-wide" id="whatsapp"><div className="feature-text"><span className="feature-number">01 / WHATSAPP AUTOMATION</span><h3>Every conversation<br />gets a next step.</h3><p>Route incoming requests, share useful replies, and keep follow-ups from falling through the cracks.</p></div><div className="service-visual whatsapp-visual"><div className="wa-chat-window" aria-label="WhatsApp conversation with Axevio AI"><div className="wa-chat-header"><span className="wa-chat-avatar"><ServiceIcon service="WhatsApp" /></span><span className="wa-chat-contact"><b>Axevio AI</b><small>online</small></span><span className="wa-chat-actions" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7 6 5h12l2 2v11H4zM9 5l1.2-2h3.6L15 5M4 9h16M9 14l2 2 4-4"/></svg><svg viewBox="0 0 24 24"><path d="M5 7.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-4l-4 3v-3a3 3 0 0 1-3-3z"/><path d="M9 10h6M9 13h4"/></svg><i>⋮</i></span></div><div className="wa-chat-history"><span className="wa-chat-day">TODAY</span><div className="wa-message-row wa-incoming"><div className="wa-message">Hi, I’m interested in booking a call.<span className="wa-message-time">10:41 AM</span></div></div><div className="wa-request-label"><i /> New request</div><div className="wa-message-row wa-outgoing"><div className="wa-message">Of course. Here are some times that work.<span className="wa-message-time">10:42 AM <svg viewBox="0 0 20 12" aria-hidden="true"><path d="m1 6 3 3 6-6M7 6l3 3 8-8"/></svg></span></div></div></div><div className="wa-chat-composer"><button type="button" aria-label="Add attachment">+</button><span>Message</span><button type="button" aria-label="Send voice message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4m-3 0h6"/></svg></button></div></div></div></article>
      <article className="feature-card edit-card" id="calendly"><span className="feature-number">02 / CALENDLY AUTOMATION</span><h3>Turn “when works?”<br />into booked.</h3><p>Share availability, confirm the appointment, and send reminders around the booking.</p><div className="calendar-visual"><div className="calendar-top"><ServiceIcon service="Calendly" /><span>Choose a time</span><i>•••</i></div><div className="calendar-days"><span>MON<br /><b>12</b></span><span>TUE<br /><b>13</b></span><span className="day-selected">WED<br /><b>14</b></span><span>THU<br /><b>15</b></span></div><div className="time-slots"><i>10:30 AM</i><i className="time-selected">1:00 PM ✓</i><i>3:30 PM</i></div></div></article>
      <article className="feature-card anywhere-card" id="gmail"><span className="feature-number">03 / GMAIL + ZOHO</span><h3>Follow up.<br />Stay in sync.</h3><p>Send the right email and keep customer context together in Zoho CRM.</p><div className="sync-visual"><div className="sync-row"><ServiceIcon service="Gmail" /><span><b>Confirmation email</b><small>Sent after booking</small></span><i>✓</i></div><div className="sync-link"><i /></div><div className="sync-row" id="zoho"><ServiceIcon service="Zoho" /><span><b>Customer record</b><small>Booking details added</small></span><i>✓</i></div></div></article>
    </div></section>

    <section className="style-section" id="about"><div className="style-copy"><span className="eyebrow">AUTOMATION THAT FITS</span><h2>Your process,<br /><em>your way.</em></h2><p>Good automation follows how your team actually works. We start with your handoffs, then shape the connections around them.</p><div className="style-points">{stylePoints.map(([title, detail]) => <div key={title}><span className="check" aria-hidden="true"><svg viewBox="0 0 44 44"><path className="check-blob" d="M22 3C31 2 40 9 41 19c2 10-5 20-15 22C15 43 5 36 3 26 1 16 9 5 18 4Z"/><path className="check-ink" d="m13 23 6 6 13-15"/></svg></span><span><b>{title}</b><small>{detail}</small></span></div>)}</div></div><div className="style-art"><svg className="style-illustration" viewBox="0 0 760 620" fill="none" aria-hidden="true"><path className="illustration-blob illustration-blob-one" d="M475 42c68-35 160-8 194 56 24 46 16 93 48 129 41 46 5 125-54 139-49 12-90-20-140 4-57 28-130-6-138-70-6-47 25-72 17-113-12-57 19-122 73-145Z"/><path className="illustration-blob illustration-blob-two" d="M40 407c27-32 81-28 108 0 21 22 30 59 11 84-20 27-56 24-72 49-16 25-55 28-74 6-20-22-6-50 5-72 11-21 3-47 22-67Z"/><path className="illustration-ink" d="M513 69c58-23 116-4 139 39m-150-20c42-27 108-20 140 15m-15 179c21-11 39-31 48-54M77 423c21-17 51-15 67 1m-71 18c17-12 42-10 55 3m-16 68c12-8 21-20 25-34"/><path className="illustration-arrow" d="M130 485c38-24 71-52 97-86m-4 19 5-24-23 7"/></svg><div className="settings-window workflow-settings"><div className="settings-head"><span className="mini-mark" aria-hidden="true" /><b>Workflow builder</b><span>•••</span></div><div className="settings-tabs"><span className="selected">Automation</span><span>Steps</span><span>Activity</span></div><div className="settings-body"><span className="setting-label">WHEN A NEW BOOKING IS MADE</span><div className="builder-step builder-step-one"><ServiceIcon service="Calendly" /><span><b>Booking confirmed</b><small>Trigger · Calendly</small></span><i>✓</i></div><div className="builder-connector"><i /></div><div className="builder-step builder-step-two"><ServiceIcon service="Gmail" /><span><b>Send confirmation</b><small>Action · Gmail</small></span><i>✓</i></div><div className="builder-connector"><i /></div><div className="builder-step builder-step-three"><ServiceIcon service="Zoho" /><span><b>Update contact</b><small>Action · Zoho CRM</small></span><i>✓</i></div></div></div></div></section>

    <section className="privacy-section" aria-labelledby="privacy-title"><div className="privacy-copy"><span className="eyebrow">DESIGNED FOR REAL TEAMS</span><h2 id="privacy-title">More flow.<br /><em>Less follow-up.</em></h2><p>Give routine handoffs a clear path, so your people can spend more time helping customers and less time moving details around.</p><a href="#faq" className="text-link">See how it works <span>↗</span></a><ol className="privacy-process" aria-label="Workflow process"><li><span className="privacy-process-number">01</span><span>CONNECT</span></li><li><span className="privacy-process-number">02</span><span>AUTOMATE</span></li><li><span className="privacy-process-number">03</span><span>FOLLOW THROUGH</span></li></ol></div><div className="privacy-art privacy-flow-art" aria-label="A connected workflow moving through three clear steps"><svg className="privacy-doodle" viewBox="0 0 560 440" fill="none" aria-hidden="true"><path className="privacy-blob" d="M278 57c60-28 105 31 146 64 46 38 79 80 58 137-15 40-59 46-82 81-29 43-40 89-95 82-51-6-73-46-122-52-58-7-124 0-144-48-21-50 29-91 44-137 14-44 9-99 51-123 40-23 96 15 144-4Z"/><path className="privacy-ink-route" d="M93 283c33-50 48-69 78-83m219 0c24 7 46 20 70 43"/><path className="privacy-ink-accent" d="M447 244l22 1-12 18"/><path className="privacy-scribble" d="M118 130c15-18 29-19 43-3m-36 9c12-10 20-10 30-1m176-76c12 5 18 12 20 23m-9-25c8 5 13 12 15 20"/></svg><div className="privacy-flow-title">One connected<br />workflow</div><div className="privacy-art-note"><span className="privacy-note-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 16c0-6 4-10 10-10s10 4 10 10-4 10-10 10S6 22 6 16Z"/><path d="M11 16c0-3 2-5 5-5s5 2 5 5-2 5-5 5"/><path d="M16 11v10"/></svg></span><span>4 tools, one clear flow<small>WhatsApp · Calendly · Gmail · Zoho</small></span></div></div></section>

    <section className="model-section"><div className="model-copy"><span className="eyebrow">FOUR TOOLS. MANY POSSIBILITIES.</span><h2>Start with one<br /><em>small win.</em></h2><p>Pick the manual handoff your team repeats most. Build from there, one useful automation at a time.</p><a className="text-link" href="/contact">Plan a workflow <span>↗</span></a></div><div className="model-cards">
      <article className="model-card"><span>01 — CONVERSATIONS</span><b>Reply and route<br />with context.</b><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><small>Connect WhatsApp requests to the right next step.</small></article>
      <article className="model-card"><span>02 — SCHEDULING</span><b>Make booking<br />feel effortless.</b><div className="language-cloud"><i>CHAT</i><b>→</b><i>TIME</i><b>→</b><i>BOOKED</i></div><small>Keep Calendly appointments and confirmations moving.</small></article>
      <article className="model-card"><span>03 — CUSTOMER CONTEXT</span><b>Keep every detail<br />in its place.</b><div className="context-lines"><i>Gmail <b>confirmation</b></i><i>Zoho <b>contact updated</b></i><i>Booking <b>synced</b></i></div><small>Link email follow-through with CRM updates.</small></article>
    </div></section>

    <section className="testimonial-section" id="stories"><div className="section-heading"><span className="eyebrow">EXAMPLES OF WHAT YOU CAN CONNECT</span><h2>Small automations.<br />Smoother days.</h2><p>Use these workflow ideas as a starting point for your own process.</p></div><div className="quote-grid use-case-grid">
      <article className="quote-card quote-big"><div className="quote-mark">↗</div><span className="feature-number">WHATSAPP → CALENDLY</span><p>A customer asks about a consultation. They get the next step, choose a time, and receive a booking confirmation.</p><div className="quote-person"><ServiceIcon service="WhatsApp" /><span><b>Conversation to appointment</b><small>Booking workflow</small></span><span className="quote-company">01</span></div><div className="quote-metric"><b>01</b><span>inquiry captured</span><b>→</b><span>appointment confirmed</span></div></article>
      <article className="quote-card"><div className="quote-stars">GMAIL + ZOHO</div><p>A confirmed booking can trigger a follow-up email and keep the customer record up to date.</p><div className="quote-person"><ServiceIcon service="Gmail" /><span><b>Email to CRM</b><small>Customer context stays together</small></span></div></article>
      <article className="quote-card"><div className="quote-stars">WHATSAPP + GMAIL</div><p>Give incoming questions a consistent response path, with room for your team to review when needed.</p><div className="quote-person"><ServiceIcon service="WhatsApp" /><span><b>Question to follow-up</b><small>Conversation workflow</small></span></div></article>
    </div></section>

    <section className="faq-section" id="faq"><div className="faq-heading"><span className="eyebrow">FAQS</span><h2>You might <em>be wondering.</em></h2></div>
      <div className="faq-card"><div className="faq-questions"><h3>Questions</h3><div className="faq-question-list" role="tablist" aria-label="Frequently asked questions">{faqItems.map(({ question }, index) => <button className={`faq-question ${selectedFaq === index ? "faq-question-active" : ""}`} id={`faq-tab-${index}`} role="tab" aria-selected={selectedFaq === index} aria-controls="faq-answer-panel" key={question} onClick={() => setSelectedFaq(index)}><span>{question}</span><i aria-hidden="true">↗</i></button>)}</div></div>
        <div className="faq-answer" id="faq-answer-panel" role="tabpanel" aria-labelledby={`faq-tab-${selectedFaq}`}><h3>Answer</h3><h4>{faqItems[selectedFaq].question}</h4><div className="faq-answer-copy" aria-live="polite">{faqItems[selectedFaq].answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><a className="faq-contact-link" href="/contact">Have another question? <span>Talk to Axevio AI ↗</span></a></div>
      </div>
    </section>

    <section className="closing-cta" id="contact"><div className="cta-art axevio-cta-art"><div className="cta-orbit" /><div className="cta-phone"><div className="phone-speaker" /><span className="phone-mark" aria-hidden="true" /><div className="cta-apps">{services.map((service) => <ServiceIcon key={service.name} service={service.name} />)}</div><small>Everything in sync</small></div><div className="cta-spark">✳</div></div><div className="cta-copy"><span className="eyebrow">LET’S MAKE WORK FLOW</span><h2>What could your<br />team <em>automate?</em></h2><p>Tell us where work gets repetitive. We’ll help you map a smoother path across WhatsApp, Calendly, Gmail, and Zoho.</p><a className="button button-dark" href="#services">Explore automation workflows <span>↗</span></a></div></section>
    <SiteFooter />
  </main>;
}
