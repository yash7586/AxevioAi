import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { automationArticles, automationIcon } from "../automations";
import PhoneMockup from "../phone-mockup";

export const instant = false;

export async function generateStaticParams() {
  return automationArticles.map(({ slug }) => ({ automation: slug }));
}

type RouteProps = { params: Promise<{ automation: string }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { automation } = await params;
  const article = automationArticles.find((item) => item.slug === automation);
  if (!article) return { title: "Automation | Axevio AI" };
  return { title: `${article.name} Automation | How It Works | Axevio AI`, description: article.summary };
}

export default async function AutomationArticlePage({ params }: RouteProps) {
  const { automation } = await params;
  const articleIndex = automationArticles.findIndex((item) => item.slug === automation);
  if (articleIndex < 0) notFound();
  const article = automationArticles[articleIndex];
  const nextArticle = automationArticles[(articleIndex + 1) % automationArticles.length];

  return <main className="how-story how-article" id="top">
    <header className="site-header how-story-header"><div className="nav-inner"><a className="brand" href="/#top" aria-label="Axevio AI home"><img className="how-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><nav className="nav-links"><a href="/#services">Services</a><a href="/how-it-works" aria-current="page">How it works</a><a href="/pricing">Pricing</a><a href="/#integrations">Integrations</a><a href="/#faq">FAQs</a></nav><div className="nav-actions"><a className="button button-dark nav-cta" href="/sign-up">Sign up <span>↗</span></a></div></div></header>
    <article className="automation-article">
      <div className="article-breadcrumb"><a href="/how-it-works">How it works</a><span>↗</span><span>{article.name} automation</span></div>
      <header className="article-hero"><div className="article-hero-copy"><span className="eyebrow">{article.eyebrow}　/　{article.number}</span><h1>{article.title}</h1><p className="article-deck">{article.summary}</p><span className="article-byline">A practical guide from Axevio AI <i /> 5 min read</span></div><div className="article-hero-visual"><div className="article-visual-wash"/><span className={`article-tool-mark ${article.slug}`}><img src={automationIcon(article.slug)} alt="" /></span><PhoneMockup screen={article.screen} title={article.phoneTitle} subtitle={article.phoneSub} index={article.number}/><span className="article-visual-note">A CLEARER CUSTOMER HANDOFF</span></div></header>
      <div className="article-body"><aside className="article-aside"><span>IN THIS STORY</span><ol>{article.sections.map((section,index)=><li key={section.heading}><a href={`#story-${index+1}`}>{section.heading}</a></li>)}</ol><a className="article-all-stories" href="/how-it-works">← All automations</a></aside><div className="article-content"><p className="article-lede">{article.intro}</p><div className="article-step-strip">{article.steps.map((step,index)=><div key={step}><span>0{index+1}</span><b>{step}</b></div>)}</div>{article.sections.map((section,index)=><section className="article-copy-section" id={`story-${index+1}`} key={section.heading}><span className="article-section-index">{article.number} / 0{index+1}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</section>)}<aside className="article-takeaway"><span>THE HANDOFF, IN A SENTENCE</span><p>{article.takeaway}</p></aside><div className="article-next"><span>KEEP EXPLORING</span><a href={`/how-it-works/${nextArticle.slug}`}><small>Next automation　↗</small><b>{nextArticle.name}</b><i>→</i></a><a className="article-back-link" href="/how-it-works">Browse all four automations</a></div></div></div>
    </article>
    <footer className="how-story-footer"><a className="brand" href="/#top"><img className="how-brand-logo" src="/axevio-mark.png" alt=""/><span>Axevio AI</span></a><p>Connected workflows, made for real teams.</p><div><a href="/pricing">Pricing</a><a href="/how-it-works">All automations</a><a href="/contact">Talk to our team</a><a href="/about">About</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms-and-conditions">Terms &amp; Conditions</a><a href="/data-deletion">Data deletion</a></div><small>© 2026 Axevio AI</small></footer>
  </main>;
}
