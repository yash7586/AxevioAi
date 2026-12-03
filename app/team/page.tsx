import type { Metadata } from "next";
import LegalFooter from "../legal-footer";

export const metadata: Metadata = {
  title: "Our Team | Axevio AI",
  description: "Meet the people bringing AI, software, design, and marketing together at Axevio AI.",
};

const team = [
  {
    name: "Yash Raj Singh",
    role: "AI Software Developer",
    focus: "AI & AUTOMATION",
    bio: "Yash’s work brings AI into practical workflow steps, from understanding a request to guiding its next action.",
  },
  {
    name: "Ashish Sharma",
    role: "AI Software Developer",
    focus: "AI & INTEGRATIONS",
    bio: "Ashish focuses on connecting AI capabilities with familiar tools, so useful context can move along with the task.",
  },
  {
    name: "Deepanshu Prasad",
    role: "Software Developer",
    focus: "SOFTWARE ENGINEERING",
    bio: "Deepanshu develops the software behind each handoff, creating a steady path from a new request through completion.",
  },
  {
    name: "Aditya Yadav",
    role: "UI/UX Designer / Social Media Marketing",
    focus: "DESIGN & COMMUNICATION",
    bio: "Aditya combines interface design with social media communication, making Axevio AI easier to understand and use.",
  },
];

const automationIdeas = [
  { name: "WhatsApp", detail: "Turn a new conversation into a clear first step.", icon: "/brand-icons/whatsapp.svg", className: "whatsapp" },
  { name: "Calendly", detail: "Make it easier to move from a request to a booked time.", icon: "/brand-icons/calendly.svg", className: "calendly" },
  { name: "Gmail", detail: "Keep confirmations and follow-up messages moving.", icon: "/brand-icons/gmail.svg", className: "gmail" },
  { name: "Zoho", detail: "Carry customer details into the right record.", icon: "/brand-icons/zoho.svg", className: "zoho" },
];

function TeamAvatar({ index, name }: { index: number; name: string }) {
  const shirts = ["#8c6dd8", "#ff735e", "#6294d8", "#69a982"];
  const blobPaths = [
    "M112 17c49-12 98 17 106 61 9 49-20 106-69 123-45 15-109-2-127-43C2 118 20 58 57 34c16-11 34-13 55-17Z",
    "M115 12c54-7 102 25 102 72 0 50-34 99-82 112-48 13-107-12-118-57C6 92 31 34 71 19c14-5 28-6 44-7Z",
    "M113 18c45-12 100 10 111 55 12 48-19 106-66 125-46 18-110-1-127-43C14 112 23 52 60 31c16-9 34-9 53-13Z",
    "M112 14c53-9 99 24 101 72 2 47-29 96-76 111-49 16-111-10-122-55C4 97 33 37 72 19c13-4 25-4 40-5Z",
  ];
  const hairPaths = [
    "M66 91c-8-43 17-70 55-70 40 0 61 29 55 75-11-7-20-20-24-34-19 18-50 27-86 25Z",
    "M67 91c-8-39 15-67 51-68 39-2 62 26 57 69-13-5-20-15-25-28-18 15-48 24-83 27Z",
    "M65 93c-5-42 20-69 55-69 39 0 61 26 58 69l-13-4-7-23-12 8-9-17-15 14-10-13-13 17-17-2Z",
    "M66 92c-7-42 18-69 54-69 38 0 60 27 56 69-10-5-18-17-21-31-19 17-51 25-89 31Z",
  ];

  return <div className={`team-avatar team-avatar-${index + 1}`} role="img" aria-label={`Illustrated avatar for ${name}`}>
    <svg viewBox="0 0 240 210" aria-hidden="true">
      <path d={blobPaths[index]} fill="#ffa044" />
      <path d="M45 210c7-36 28-55 75-55s69 19 76 55" fill={shirts[index]} stroke="#29272d" strokeWidth="7" strokeLinejoin="round" />
      <path d="M106 146v23c8 8 22 8 30 0v-25" fill="#efbd97" stroke="#29272d" strokeWidth="6" strokeLinejoin="round" />
      <path d="M82 83c-10-7-19-2-18 10 0 10 6 16 16 15m84-25c10-7 19-2 18 10 0 10-6 16-16 15" fill="#f2c49e" stroke="#29272d" strokeWidth="5" strokeLinejoin="round" />
      <path d="M80 93c0-38 17-58 42-58s42 20 42 58c0 37-18 63-42 63S80 130 80 93Z" fill="#f2c49e" stroke="#29272d" strokeWidth="7" />
      <path d={hairPaths[index]} fill="#29272d" stroke="#29272d" strokeWidth="7" strokeLinejoin="round" />
      <path d="M99 103q8-7 16 0m17 0q8-7 16 0" fill="none" stroke="#29272d" strokeWidth="5" strokeLinecap="round" />
      <path d="M107 111v5m26-5v5m-11 2q-4 8 2 10m-17 10q12 10 24 0" fill="none" stroke="#29272d" strokeWidth="4.5" strokeLinecap="round" />
      {index === 1 && <path d="m103 166 19 12 19-12" fill="none" stroke="#29272d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      {index === 3 && <g fill="none" stroke="#29272d" strokeWidth="4"><circle cx="105" cy="107" r="13"/><circle cx="145" cy="107" r="13"/><path d="M118 106h14"/></g>}
      <path d="M51 196c7-13 17-20 29-25m78 1c13 5 22 13 29 24" fill="none" stroke="#29272d" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 69q8-15 20-16m164 93 10 8" fill="none" stroke="#29272d" strokeWidth="4" strokeLinecap="round" />
    </svg>
  </div>;
}

export default function TeamPage() {
  return <main className="legal-page team-page" id="top">
    <header className="legal-header team-header">
      <a className="legal-brand" href="/" aria-label="Axevio AI home"><img src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a>
      <nav aria-label="Main navigation"><a href="/about">About</a><a href="/how-it-works">How it works</a><a href="/pricing">Pricing</a><a className="legal-header-cta" href="/contact">Talk through a workflow <span>↗</span></a></nav>
    </header>

    <section className="team-hero">
      <div className="legal-eyebrow"><i/> THE PEOPLE BEHIND AXEVIO AI</div>
      <div className="team-hero-grid">
        <h1>People who make<br/><em>work flow.</em></h1>
        <div className="team-hero-copy"><p>AI, software, design, and communication come together to make everyday work feel more connected.</p><span>FOUR PEOPLE · ONE SHARED PURPOSE</span></div>
      </div>
      <div className="team-doodle" aria-hidden="true"><svg viewBox="0 0 1000 90" preserveAspectRatio="none"><path d="M10 45c120-50 160 49 270 0s160-42 255 0 167 44 260 0 135-35 195 0"/><path d="m960 34 30 11-26 18"/></svg></div>
    </section>

    <section className="team-people" aria-labelledby="team-people-title">
      <div className="team-section-heading"><div><span className="legal-eyebrow"><i/> MEET THE TEAM</span><h2 id="team-people-title">Different strengths.<br/><em>One connected team.</em></h2></div><p>Each person brings a different part of the product to life—from the intelligence behind an automation to the experience people see and use.</p></div>
      <div className="team-grid">{team.map((member, index) => <article className={`team-card team-card-${index + 1}`} key={member.name}>
        <div className="team-card-art"><TeamAvatar index={index} name={member.name}/></div>
        <div className="team-card-copy"><span className="team-focus">{member.focus}</span><h3>{member.name}</h3><p className="team-role">{member.role}</p><span className="team-experience-label">EXPERIENCE</span><p className="team-bio">{member.bio}</p></div>
      </article>)}</div>
    </section>

    <section className="team-automations" aria-labelledby="team-automations-title">
      <div className="team-automations-heading"><span className="legal-eyebrow"><i/> WHAT WE BRING TOGETHER</span><h2 id="team-automations-title">Four tools.<br/><em>One clearer flow.</em></h2><p>Our team connects the steps between the tools customers already use.</p></div>
      <div className="team-automation-list">{automationIdeas.map((item) => <article className="team-automation-card" key={item.name}><div className={`team-automation-icon ${item.className}`}><img src={item.icon} alt=""/></div><h3>{item.name}</h3><p>{item.detail}</p><span className="team-automation-arrow" aria-hidden="true">↗</span></article>)}</div>
    </section>

    <section className="team-cta"><div><span className="legal-eyebrow"><i/> LET’S BUILD A BETTER FLOW</span><h2>Have a workflow<br/>in mind?</h2><p>Tell us where work gets repetitive. We’ll help map the next step.</p></div><a href="/contact">Talk to our team <span>↗</span></a></section>
    <LegalFooter/>
  </main>;
}
