"use client";

import { useState, type FormEvent } from "react";

export default function ContactLetter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"writing" | "posting" | "posted">("writing");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim() || !email.trim()) return;
    setState("posting");
    window.setTimeout(() => setState("posted"), 1500);
  }

  function writeAnother() {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setState("writing");
  }

  return <main className="contact-page" id="top">
    <header className="site-header contact-header"><div className="nav-inner"><a className="brand" href="/#top" aria-label="Axevio AI home"><img className="contact-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><a className="contact-back-link" href="/">← Back to home</a></div></header>
    <section className="contact-hero"><div className="contact-intro"><span className="eyebrow">A NOTE TO OUR TEAM</span><h1>Tell us what’s<br /><em>on your mind.</em></h1><p>Tell us what feels repetitive, where a handoff gets stuck, or what you would like your team to spend less time doing. A few words is plenty.</p><div className="contact-ink-mark" aria-hidden="true"><svg viewBox="0 0 180 68" fill="none"><path d="M4 42c26-31 22-38 27-31 4 5-11 31-5 34 5 3 24-32 31-29 6 3-11 28-6 32 5 4 25-25 31-22 5 3-2 19 4 22 8 4 19-14 28-12 8 2 6 13 15 15 10 2 21-10 46-8"/><path d="m159 31 16 3-10 12"/></svg></div><div className="contact-address"><span>TO</span><b>Axevio AI team</b><small>Workflow ideas, questions, or just a hello.</small></div></div>
      <div className={`contact-mailer ${state === "posting" ? "is-posting" : ""} ${state === "posted" ? "is-posted" : ""}`}>
        <div className="contact-envelope" aria-hidden="true"><div className="contact-envelope-back"/><div className="contact-envelope-flap"/><span className="contact-envelope-seal">A</span><span className="contact-envelope-lines"/></div>
        <div className="contact-paper">
          {state !== "posted" ? <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-letter-top"><span>AXEVIO AI <i>·</i> CORRESPONDENCE</span><span>01 / 01</span></div>
            <label className="contact-field"><span>YOUR NAME <small>OPTIONAL</small></span><input autoComplete="name" maxLength={100} placeholder="What should we call you?" value={name} onChange={(event) => setName(event.target.value)} /></label>
            <label className="contact-field"><span>YOUR EMAIL</span><input type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label className="contact-field"><span>SUBJECT <small>OPTIONAL</small></span><input maxLength={120} placeholder="What’s this about?" value={subject} onChange={(event) => setSubject(event.target.value)} /></label>
            <label className="contact-field contact-message-field"><span>YOUR NOTE</span><textarea required rows={5} placeholder="Write as much or as little as you like…" value={message} onChange={(event) => setMessage(event.target.value)} /></label>
            <div className="contact-letter-bottom"><span>{message.length} characters</span><button type="submit" disabled={state === "posting" || !message.trim() || !email.trim()}>{state === "posting" ? "Folding your note…" : "Seal & post your note"}<b aria-hidden="true">↗</b></button></div>
          </form> : <div className="contact-success" role="status"><span className="contact-success-stamp">✳</span><span className="eyebrow">LETTER POSTED</span><h2>Thanks for<br /><em>writing to us.</em></h2><p>Your note has made its little journey. In this demo, the letter animation is local—nothing has been emailed or saved.</p><button type="button" onClick={writeAnother}>Write another note <span>↗</span></button></div>}
        </div>
        <div className="contact-postmark" aria-hidden="true"><span>AXEVIO<br />MAIL</span><i>✳</i></div>
        <span className="contact-demo-note">DEMO MODE <i /> Your message stays in this preview.</span>
      </div>
    </section>
    <footer className="contact-footer"><a className="brand" href="/#top"><img className="contact-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><span>Good workflows start with a conversation.</span><nav aria-label="Company policies"><a href="/about">About</a><a href="/privacy-policy">Privacy</a><a href="/terms-and-conditions">Terms</a><a href="/data-deletion">Data deletion</a></nav><a href="/how-it-works">Explore how it works ↗</a></footer>
  </main>;
}
