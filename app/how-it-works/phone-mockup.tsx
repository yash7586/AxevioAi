import { automationIcon } from "./automations";

export default function PhoneMockup({ screen, title, subtitle, index }: { screen: string; title: string; subtitle: string; index?: string }) {
  const icon = screen === "chat" ? "whatsapp" : screen === "booking" ? "calendly" : screen === "email" ? "gmail" : "zoho";
  return <div className={`story-phone story-phone-${screen}`} aria-label={`${title} mobile workflow preview`}>
    <div className="story-phone-frame"><div className="story-phone-notch" />
      <div className="story-phone-top"><span>9:41</span><span>●●●　◖</span></div>
      <div className="story-appbar"><span className={`story-app-icon ${screen}`}><img src={automationIcon(icon)} alt="" /></span><span><b>{title}</b><small>{subtitle}</small></span><i>•••</i></div>
      {screen === "chat" && <div className="story-screen story-chat-screen"><span className="story-date">TODAY</span><div className="story-bubble story-bubble-in">Hi, I’m looking to book a consultation.<small>10:24</small></div><div className="story-status">NEW REQUEST <i /></div><div className="story-bubble story-bubble-out">Of course. I can help you find a time that works.<small>10:24　✓✓</small></div><div className="story-composer">Message <span>＋　◉　➤</span></div></div>}
      {screen === "booking" && <div className="story-screen story-booking-screen"><span className="story-screen-kicker">PICK A DAY</span><div className="story-calendar"><b>December 2026</b><div className="story-weekdays">M　T　W　T　F　S　S</div><div className="story-days"><i>12</i><i>13</i><i className="chosen">14</i><i>15</i><i>16</i><i>17</i><i>18</i></div></div><span className="story-screen-kicker">AVAILABLE TIMES</span><div className="story-time">10:30 AM <b>›</b></div><div className="story-time selected">1:00 PM <b>✓</b></div><div className="story-time">2:30 PM <b>›</b></div><span className="story-confirm">Booking confirmed <b>✓</b></span></div>}
      {screen === "email" && <div className="story-screen story-email-screen"><span className="story-email-label">TO</span><b>Priya Sharma</b><div className="story-email-rule"/><span className="story-email-label">SUBJECT</span><b>Your consultation is confirmed</b><div className="story-email-body">Hi Priya,<br /><br />Your consultation is booked for <strong>Wednesday at 1:00 PM</strong>.<br /><br />We look forward to speaking with you.<br /><br />Best,<br />The team</div><span className="story-send-state">Sent <i>✓</i></span></div>}
      {screen === "crm" && <div className="story-screen story-crm-screen"><div className="story-avatar">PS</div><h4>Priya Sharma</h4><span className="story-crm-company">Prospect · New inquiry</span><div className="story-crm-row"><small>EMAIL</small><b>priya@example.com</b></div><div className="story-crm-row"><small>LAST ACTIVITY</small><b>Consultation booked</b></div><div className="story-crm-row"><small>NEXT STEP</small><b>Send meeting details</b></div><span className="story-sync-state"><i /> Record up to date</span></div>}
      <div className="story-phone-home" />
    </div>{index && <span className="story-phone-index">AXEVIO AI　/　{index}</span>}
  </div>;
}
