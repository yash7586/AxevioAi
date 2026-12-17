"use client";

import { useEffect, useState } from "react";
import "./account-overview.css";

type Draft = { brand: string; description: string; website: string; category: string; country: string; links: string[] };
type BusinessProfile = { picture: string; description: string; address: string; email: string; vertical: string; websites: string[] };
const emptyDraft: Draft = { brand: "", description: "", website: "", category: "", country: "", links: [""] };
const draftKey = "axevio-oba-draft-v1";
const profileKey = "axevio-whatsapp-business-profile-v1";
const emptyProfile: BusinessProfile = { picture: "", description: "", address: "", email: "", vertical: "OTHER", websites: [""] };
const verticals = ["OTHER", "AUTOMOTIVE", "BEAUTY", "APPAREL", "EDUCATION", "ENTERTAINMENT", "EVENT_PLANNING", "FINANCE", "GROCERY", "GOVERNMENT", "HOTEL", "HEALTH", "NONPROFIT", "PROFESSIONAL_SERVICES", "RETAIL", "TRAVEL", "RESTAURANT", "NOT_A_BIZ"];
const tiers = ["50", "250", "2K", "10K", "100K", "Unlimited"];
const steps = ["Check eligibility", "Brand information", "Supporting evidence", "Review", "Submit", "Track"];
const verificationSteps = ["GST Details", "Communication", "Verify OTP", "Done"];
const isWebUrl = (value: string) => {
  try { return ["http:", "https:"].includes(new URL(value).protocol); }
  catch { return false; }
};

function Glyph({ name }: { name: "business" | "shield" | "capacity" | "phone" | "verified" | "quality" | "profile" }) {
  const paths = {
    business: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
    shield: <><path d="M12 2 20 5v6c0 5-3 8-8 11-5-3-8-6-8-11V5z"/><path d="m9 12 2 2 4-4"/></>,
    capacity: <><path d="M4 19V5m0 14h16M8 15v-3m4 3V9m4 6V6m4 9v-4"/></>,
    phone: <path d="M7.2 3.5 5.5 4.7a3 3 0 0 0-1.2 3.1c1.4 6 6.1 10.7 12.1 12.1a3 3 0 0 0 3.1-1.2l1.2-1.7a1.5 1.5 0 0 0-.5-2.1l-3.1-1.9a1.5 1.5 0 0 0-1.8.2l-1.4 1.3a13 13 0 0 1-4.4-4.4l1.3-1.4a1.5 1.5 0 0 0 .2-1.8L9.3 4a1.5 1.5 0 0 0-2.1-.5Z"/>,
    verified: <><path d="m12 2 2.5 1.6 2.9-.2 1.2 2.6 2.5 1.5-.5 2.9L22 13l-2.2 2-.2 3-2.9.6L15 21l-3-1-3 1-1.7-2.4-2.9-.6-.2-3L2 13l1.4-2.6-.5-2.9L5.4 6l1.2-2.6 2.9.2L12 2Z"/><path d="m8.5 12 2.3 2.3 4.7-4.7"/></>,
    quality: <><path d="M3 12h4l2-4 3 8 2-4h7"/><path d="M5 5a9 9 0 0 1 14 0M5 19a9 9 0 0 0 14 0"/></>,
    profile: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.4 3.5-2.4s2.9.8 3.5 2.4M15 9h3m-3 3h3m-3 3h3"/></>,
  };
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Fact({ label, value }: { label: string; value?: string | null }) {
  return <div className="wa-account-fact"><span>{label}</span><strong>{value || "Not available"}</strong></div>;
}

function EditGlyph() {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 5 5 5M4 20l4.2-.9L19 8.3a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z"/><path d="M13 20h7"/></svg>;
}

export default function WhatsAppAccountOverview() {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [saved, setSaved] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [verificationStep, setVerificationStep] = useState(0);
  const [verificationMethod, setVerificationMethod] = useState<"GST" | "MSME">("GST");
  const [verificationNumber, setVerificationNumber] = useState("");
  const [verificationDocument, setVerificationDocument] = useState<File | null>(null);
  const [profile, setProfile] = useState<BusinessProfile>(emptyProfile);
  const [profileDraft, setProfileDraft] = useState<BusinessProfile>(emptyProfile);
  const [profileEditing, setProfileEditing] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [status, setStatus] = useState("Account data is not connected to this dashboard.");
  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (raw) {
        const stored = JSON.parse(raw) as Partial<Draft>;
        setDraft({ ...emptyDraft, ...stored, links: Array.isArray(stored.links) ? stored.links.slice(0, 5) : [""] });
      }
      const savedProfile = localStorage.getItem(profileKey);
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile) as Partial<BusinessProfile>;
        const loaded = { ...emptyProfile, ...parsed, websites: Array.isArray(parsed.websites) ? parsed.websites.slice(0, 2) : [""] };
        setProfile(loaded);
        setProfileDraft(loaded);
      }
    } catch { setStatus("Could not load your browser draft."); }
  }, []);
  const update = (field: keyof Omit<Draft, "links">, value: string) => { setDraft(current => ({ ...current, [field]: value })); setSaved(false); };
  const save = () => {
    try { localStorage.setItem(draftKey, JSON.stringify(draft)); setSaved(true); }
    catch { setStatus("Draft could not be saved in this browser."); }
  };
  const refresh = () => setStatus("Meta synchronization is unavailable until an authorized account connection is configured.");
  const editProfile = () => { setProfileDraft({ ...profile, websites: [...profile.websites] }); setProfileSaved(false); setProfileEditing(true); };
  const updateProfile = (field: keyof Omit<BusinessProfile, "websites">, value: string) => setProfileDraft(current => ({ ...current, [field]: value }));
  const saveProfile = () => {
    try {
      const next = { ...profileDraft, websites: profileDraft.websites.map(site => site.trim()).filter(Boolean).slice(0, 2) };
      localStorage.setItem(profileKey, JSON.stringify(next));
      setProfile(next);
      setProfileDraft(next);
      setProfileEditing(false);
      setProfileSaved(true);
      setStatus("Business profile saved in this browser. It has not been synced to Meta.");
    } catch { setStatus("Could not save this business profile in your browser."); }
  };
  const selectProfilePicture = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) { setStatus("Choose an image file up to 5 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => setProfileDraft(current => ({ ...current, picture: String(reader.result || "") }));
    reader.readAsDataURL(file);
  };
  const evidenceLinks = draft.links.map(link => link.trim()).filter(Boolean);
  const canReview = Boolean(draft.brand.trim() && draft.description.trim() && isWebUrl(draft.website.trim()) && draft.category.trim() && draft.country.trim() && evidenceLinks.every(isWebUrl));

  return <div className="wa-account-page">
    <div className="wa-account-layout">
      <section className="wa-account-card wa-account-overview"><div className="wa-account-card-title"><span className="wa-account-icon"><Glyph name="business" /></span><div><span className="wa-account-eyebrow">CONNECTED BUSINESS</span><h2>Business Account Overview</h2></div><span className="wa-account-pill">Connection unverified</span></div><div className="wa-whatsapp-preview"><div className="wa-whatsapp-preview-top"><div className="wa-whatsapp-preview-avatar">{profile.picture ? <img src={profile.picture} alt="Business profile"/> : <Glyph name="business"/>}</div><div className="wa-whatsapp-preview-identity"><strong>Business name unavailable</strong><div><span>Phone number unavailable</span><button type="button" aria-label="Copy phone number" disabled>▢</button></div></div><div className="wa-whatsapp-preview-actions"><button type="button" aria-label="Preview business profile" title="Preview business profile" onClick={() => setStatus("WhatsApp profile preview is shown below. Live Meta profile data is unavailable.") }><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button><button type="button" aria-label="Edit business profile" title="Edit business profile" onClick={editProfile}><EditGlyph/></button></div></div><div className="wa-whatsapp-preview-bottom"><div className="wa-whatsapp-preview-link"><span>{profile.websites.find(Boolean) || "Business link unavailable"}</span><button type="button" aria-label="Copy business link" title="Copy business link" disabled>▢</button><button type="button" aria-label="Show QR code" title="Show QR code" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM19 14v2m-5 3h3m2 2h2m-2-5v5"/></svg></button><button type="button" aria-label="Share business link" title="Share business link" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 11 6-5m-6 8 6 4"/></svg></button></div></div></div><div className="wa-account-facts"><Fact label="Description" value={profile.description}/><Fact label="Address" value={profile.address}/><Fact label="Email" value={profile.email}/><Fact label="Vertical" value={profile.vertical}/><Fact label="Website" value={profile.websites.filter(Boolean).join(" · ") || null}/><Fact label="WABA ID"/><Fact label="Phone number"/><Fact label="Business Portfolio"/><Fact label="Last synchronized"/></div>{profileSaved && <p className="wa-account-profile-saved" role="status">Saved in this browser · not synced to Meta</p>}</section>

      <section className="wa-account-card wa-account-verification">
        <div className="wa-account-card-title"><span className="wa-account-icon purple"><Glyph name="shield" /></span><div><span className="wa-account-eyebrow">META BUSINESS</span><h2>Business Verification</h2></div></div>
        <span className="wa-account-pill neutral">Status unavailable</span>
        <p className="wa-account-card-copy">Meta verification status will appear after an authorized account connection.</p>
        <div className="wa-account-facts wa-account-verification-facts"><Fact label="Legal name"/><Fact label="Verification method"/><Fact label="Last updated"/></div>
        <div className="wa-account-journey wa-account-verification-journey" aria-label="Business verification steps">{verificationSteps.map((label, index) => <button type="button" className={verificationStep === index ? "selected" : ""} key={label} onClick={() => setVerificationStep(index)} aria-current={verificationStep === index ? "step" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{label}</button>)}</div>
        <div className="wa-account-step-panel wa-account-verification-panel">
          {verificationStep === 0 && <><h3>GST Details</h3><p>Enter your GST or MSME details. AXEVIO cannot submit or verify them until an authorized verification provider is connected.</p><div className="wa-account-methods" aria-label="Document type"><button type="button" className={verificationMethod === "GST" ? "selected" : ""} onClick={() => { setVerificationMethod("GST"); setVerificationNumber(""); setVerificationDocument(null); }}>GST</button><button type="button" className={verificationMethod === "MSME" ? "selected" : ""} onClick={() => { setVerificationMethod("MSME"); setVerificationNumber(""); setVerificationDocument(null); }}>MSME</button></div><label className="wa-account-verification-field">{verificationMethod} number<input value={verificationNumber} onChange={event => setVerificationNumber(event.target.value.toUpperCase())} placeholder={`Enter ${verificationMethod} number`} autoComplete="off" /></label><label className="wa-account-verification-field">{verificationMethod} document<input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={event => setVerificationDocument(event.target.files?.[0] ?? null)} /></label>{verificationDocument && <p className="wa-account-local-file">{verificationDocument.name} selected locally. It has not been uploaded.</p>}<button className="wa-account-button" type="button" disabled>Verify details</button></>}
          {verificationStep === 1 && <><h3>Communication</h3><p>Verified contacts linked to your business will appear here when a supported verification provider supplies them.</p><div className="wa-account-empty-inline">No verified email or phone contact is available.</div><button className="wa-account-button" type="button" disabled>Send OTP</button></>}
          {verificationStep === 2 && <><h3>Verify OTP</h3><p>OTP verification becomes available after a real code has been sent to a verified contact.</p><div className="wa-account-empty-inline">No OTP has been sent.</div><button className="wa-account-button" type="button" disabled>Verify OTP</button></>}
          {verificationStep === 3 && <><h3>Done</h3><p>There is no verified result yet. Meta&apos;s actual decision will appear here after the business verification workflow is connected.</p><span className="wa-account-pill">Awaiting verified status</span></>}
        </div>
        <div className="wa-account-next"><b>Next action</b><span>Connect your Meta Business Portfolio and complete verification through an authorized workflow.</span></div>
        <button className="wa-account-button" type="button" onClick={() => { setVerificationStep(3); refresh(); }}>View verification status</button>
      </section>

      <section className="wa-account-card wa-account-capacity"><div className="wa-account-card-title"><span className="wa-account-icon blue"><Glyph name="capacity" /></span><div><span className="wa-account-eyebrow">MESSAGING</span><h2>Messaging Capacity</h2></div></div><div className="wa-account-capacity-halves"><div className="wa-account-capacity-current"><div className="wa-account-capacity-hero"><div><span>Current rolling 24-hour limit</span><strong>—</strong><small>Unique customers · tier unavailable</small></div><div><span>Usage</span><strong>—</strong><small>Not available</small></div></div><div className="wa-account-tier" aria-label="Possible messaging tiers">{tiers.map(tier => <div key={tier}><i/><span>{tier}</span></div>)}</div><p className="wa-account-card-copy">Tier progression is illustrative. Your current tier, next tier and eligibility require Meta data.</p><div className="wa-account-facts two"><Fact label="Next tier"/><Fact label="Upgrade eligibility"/></div></div><div className="wa-account-billing"><div className="wa-account-billing-head"><h3>WhatsApp Billing</h3><span>Billing data unavailable</span></div><p className="wa-account-billing-period">Current billing period · actual Meta billing data unavailable</p><div className="wa-account-billing-balances"><div><span>Total spent</span><strong>—</strong></div><div><span>Remaining balance</span><strong>—</strong></div></div><div className="wa-account-wallet-label"><b>Wallet utilization</b><span>Unavailable</span></div><div className="wa-account-wallet-track"><i/></div><div className="wa-account-billing-lists"><section><h4>Category-wise spending</h4>{["Marketing", "Utility", "Authentication"].map(label => <div className="wa-account-billing-row" key={label}><span>{label}</span><strong>—</strong><i/></div>)}</section><section><h4>Recent transactions</h4><p>No billing transactions available.</p></section></div><small className="wa-account-billing-note">Billing details appear when supported account data is connected.</small></div></div></section>

      <section className="wa-account-card wa-account-oba" id="wa-oba"><div className="wa-account-oba-head"><div className="wa-account-card-title"><span className="wa-account-icon blue"><Glyph name="verified" /></span><div><span className="wa-account-eyebrow">OFFICIAL BUSINESS ACCOUNT</span><h2>Blue Tick application</h2></div></div></div><p className="wa-account-card-copy">Build customer trust with an official WhatsApp business identity. Meta decides approval; this is separate from Meta Verified.</p><div className="wa-account-facts two"><Fact label="OBA status"/><Fact label="Eligibility"/><Fact label="Business verification"/><Fact label="Display name approval"/><Fact label="Two-step verification"/><Fact label="Brand notability"/></div><div className="wa-account-journey" aria-label="Application preparation steps">{steps.map((label, index) => <button type="button" className={activeStep === index ? "selected" : ""} key={label} onClick={() => setActiveStep(index)}><span>{String(index + 1).padStart(2,"0")}</span>{label}</button>)}</div>
        {activeStep === 0 && <div className="wa-account-step-panel"><h3>Check eligibility</h3><p>Account access is needed to check business verification, display name approval and OBA eligibility.</p><button className="wa-account-button" type="button" onClick={refresh}>Check available information</button></div>}
        {activeStep === 1 && <div className="wa-account-step-panel"><h3>Prepare brand information</h3><div className="wa-account-form"><label>Official brand name<input value={draft.brand} onChange={event => update("brand",event.target.value)} /></label><label>Website<input type="url" value={draft.website} onChange={event => update("website",event.target.value)} placeholder="https://" /></label><label>Business category<input value={draft.category} onChange={event => update("category",event.target.value)} /></label><label>Country of operation<input value={draft.country} onChange={event => update("country",event.target.value)} /></label><label className="wide">Business description<textarea rows={3} value={draft.description} onChange={event => update("description",event.target.value)} /></label></div><button className="wa-account-button" type="button" onClick={save}>Save browser draft</button>{saved && <span className="wa-account-saved" role="status">Saved in this browser</span>}</div>}
        {activeStep === 2 && <div className="wa-account-step-panel"><h3>Supporting evidence</h3><p>Add up to five links to independent publications about your brand, where required.</p>{draft.links.map((link,index) => <label className="wa-account-evidence" key={index}>Publication link {index + 1}<input type="url" value={link} placeholder="https://" onChange={event => { const links = [...draft.links]; links[index] = event.target.value; setDraft(current => ({ ...current, links })); setSaved(false); }} /></label>)}<div className="wa-account-inline-actions">{draft.links.length < 5 && <button type="button" className="wa-account-link" onClick={() => setDraft(current => ({ ...current, links: [...current.links, ""] }))}>+ Add link</button>}<button type="button" className="wa-account-button" onClick={save}>Save browser draft</button></div></div>}
        {activeStep === 3 && <div className="wa-account-step-panel"><h3>Review application</h3><div className="wa-account-facts two"><Fact label="Brand" value={draft.brand}/><Fact label="Website" value={draft.website}/><Fact label="Category" value={draft.category}/><Fact label="Country" value={draft.country}/><Fact label="Description" value={draft.description}/><Fact label="Media links" value={evidenceLinks.length ? String(evidenceLinks.length) : null}/></div><p>{canReview ? "Draft information is ready for a manual review. Meta eligibility has not been confirmed." : "Complete every brand field and use valid website and publication URLs before reviewing your draft."}</p></div>}
        {activeStep === 4 && <div className="wa-account-step-panel"><h3>Submit application</h3><p>Official submission is unavailable until AXEVIO has an authorized Meta OBA submission workflow. Your draft has not been submitted.</p><button type="button" className="wa-account-button" disabled>Submit to Meta</button></div>}
        {activeStep === 5 && <div className="wa-account-step-panel"><h3>Track application</h3><p>No application status is available. A submitted or approved status appears only after Meta confirms it.</p><span className="wa-account-pill neutral">Status unavailable</span></div>}
      </section>

      <section className="wa-account-card wa-account-small"><div className="wa-account-card-title"><span className="wa-account-icon"><Glyph name="phone" /></span><h2>Connected Phone Numbers</h2></div><p className="wa-account-empty">No phone number information available.</p></section>
      <section className="wa-account-card wa-account-small"><div className="wa-account-card-title"><span className="wa-account-icon purple"><Glyph name="profile" /></span><h2>Business Profile</h2></div><p className="wa-account-empty">Business profile details appear after account synchronization.</p></section>
      <section className="wa-account-card wa-account-small"><div className="wa-account-card-title"><span className="wa-account-icon blue"><Glyph name="quality" /></span><h2>Account Health & Quality</h2></div><p className="wa-account-empty">Quality rating and account health are not available.</p></section>
    </div>
    {profileEditing && <div className="wa-profile-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setProfileEditing(false); }}><section className="wa-profile-dialog" role="dialog" aria-modal="true" aria-labelledby="wa-profile-title"><header className="wa-profile-dialog-head"><div><h2 id="wa-profile-title">Edit business profile</h2><p>Update the information shown on your WhatsApp Business profile.</p></div><button type="button" className="wa-profile-close" aria-label="Close" onClick={() => setProfileEditing(false)}>×</button></header><div className="wa-profile-form"><div className="wa-profile-picture wide"><div className="wa-profile-field-copy"><strong>Profile Picture</strong><span>Max size 5 MB. A 640 × 640 image is recommended.</span><span>Images under 192 px may cause issues.</span></div><div className="wa-profile-picture-actions"><div className="wa-account-profile-avatar large">{profileDraft.picture ? <img src={profileDraft.picture} alt="Business profile preview" /> : <Glyph name="business" />}</div><label className="wa-profile-change">Change<input type="file" accept="image/*" onChange={event => selectProfilePicture(event.target.files?.[0])} /></label><button type="button" className="wa-profile-remove" onClick={() => setProfileDraft(current => ({ ...current, picture: "" }))}>Remove</button></div></div><label className="wa-profile-field"><strong>Description</strong><span>Description of the business. Maximum of 256 characters.</span><textarea maxLength={256} value={profileDraft.description} onChange={event => updateProfile("description", event.target.value)} placeholder="Enter Description"/><small>{profileDraft.description.length}/256</small></label><label className="wa-profile-field"><strong>Address</strong><span>Address of the business. Maximum of 256 characters.</span><input maxLength={256} value={profileDraft.address} onChange={event => updateProfile("address", event.target.value)} placeholder="Enter Address"/></label><label className="wa-profile-field"><strong>Email</strong><span>Email address to contact the business. Maximum of 128 characters.</span><input type="email" maxLength={128} value={profileDraft.email} onChange={event => updateProfile("email", event.target.value)} placeholder="Enter Email"/></label><label className="wa-profile-field"><strong>Vertical</strong><span>Industry of the business.</span><select value={profileDraft.vertical} onChange={event => updateProfile("vertical", event.target.value)}>{verticals.map(vertical => <option key={vertical} value={vertical}>{vertical.replaceAll("_", " ")}</option>)}</select></label><div className="wa-profile-field wide"><strong>Websites</strong><span>URLs associated with the business (website, Facebook Page, Instagram). Maximum 2 websites, 256 characters each.</span>{profileDraft.websites.map((website, index) => <div className="wa-profile-website-row" key={index}><input type="url" maxLength={256} value={website} onChange={event => setProfileDraft(current => ({ ...current, websites: current.websites.map((item, itemIndex) => itemIndex === index ? event.target.value : item) }))} placeholder="Enter Website"/>{index > 0 && <button type="button" aria-label="Remove website" onClick={() => setProfileDraft(current => ({ ...current, websites: current.websites.filter((_, itemIndex) => itemIndex !== index) }))}>×</button>}</div>)}{profileDraft.websites.length < 2 && <button type="button" className="wa-profile-add" onClick={() => setProfileDraft(current => ({ ...current, websites: [...current.websites, ""] }))}>+ Add website</button>}</div></div><footer className="wa-profile-actions"><button type="button" className="wa-profile-remove" onClick={() => setProfileEditing(false)}>Cancel</button><button type="button" className="wa-profile-save" onClick={saveProfile}>Save</button></footer></section></div>}
  </div>;
}
