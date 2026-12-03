export type AutomationArticle = {
  slug: string;
  number: string;
  name: string;
  eyebrow: string;
  title: string;
  summary: string;
  intro: string;
  phoneTitle: string;
  phoneSub: string;
  screen: string;
  steps: string[];
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
};

export const automationArticles: AutomationArticle[] = [
  {
    slug: "whatsapp", number: "01", name: "WhatsApp", eyebrow: "CONVERSATION AUTOMATION", title: "A better next step starts with a better conversation.", summary: "Give incoming WhatsApp requests a clear path from first message to the right follow-through.", intro: "A customer rarely thinks in systems. They send a message because they need an answer, a booking, or a little help deciding what to do next. The workflow should feel just as natural.", phoneTitle: "Customer conversation", phoneSub: "WhatsApp · New request", screen: "chat",
    steps: ["A customer sends a message", "The request is understood", "A useful next step is shared"],
    sections: [
      { heading: "Meet the customer in the channel they chose", paragraphs: ["WhatsApp is often where a customer starts a conversation with a business. A useful automation begins by recognizing the kind of request and keeping the reply connected to what the person actually asked.", "For example, someone asking about a consultation may need booking options. A customer asking a general question may need a helpful answer or a handoff to a teammate. The next step depends on the conversation and the process your team wants to follow."] },
      { heading: "Make the handoff feel considered", paragraphs: ["A workflow can carry the request into the next part of the customer journey: sharing a booking link, preparing a follow-up, or flagging a message for review. If a person needs to make the decision, the workflow can leave that decision with them.", "That keeps the experience useful without making every conversation sound like a template. Your team sets the tone, the boundaries, and the moments where a person should step in."] },
      { heading: "Keep the conversation connected", paragraphs: ["When WhatsApp is connected with Calendly, Gmail, or Zoho, the details a team needs can move along with the request. A booked time can lead to a confirmation; a useful customer detail can be ready for the CRM.", "The aim is a clear continuation from message to next step, with the team able to see where the request has gone."] },
    ], takeaway: "A good WhatsApp workflow makes the next step easier to see—for the customer and for the team."
  },
  {
    slug: "calendly", number: "02", name: "Calendly", eyebrow: "BOOKING AUTOMATION", title: "Make it easy to turn interest into a booked time.", summary: "Connect a customer’s request to booking options, reminders, and the follow-up that comes after.", intro: "The moment a customer says “let’s talk” should not begin a long back-and-forth about availability. A booking workflow gives that intention a straightforward path to a time that works.", phoneTitle: "Choose a time", phoneSub: "Calendly · Consultation", screen: "booking",
    steps: ["A meeting is requested", "Available times are shared", "The confirmed booking moves on"],
    sections: [
      { heading: "Start with a real booking request", paragraphs: ["A booking flow can begin in different places: a WhatsApp conversation, a website enquiry, or a teammate deciding a call is the right next step. The important part is recognizing when someone is ready to choose a time.", "From there, the workflow can direct them to the booking options your team has set up in Calendly, so they can pick a suitable slot themselves."] },
      { heading: "Let the confirmed time carry forward", paragraphs: ["Once a booking is made, that moment can trigger the next useful actions. The customer might receive an email confirmation, while the team can have the appointment details available for the conversation that follows.", "This keeps the booking attached to the request that started it, so the appointment does not become an isolated calendar event without context."] },
      { heading: "Leave room for the way your team works", paragraphs: ["Some teams want an automatic confirmation and reminder. Others need a person to review the request first. A Calendly workflow can be shaped around those decisions, including where a manual check belongs.", "The result is a booking process that fits the experience you want to offer, rather than adding steps just because they are available."] },
    ], takeaway: "The useful part of booking automation is what happens around the appointment: clear options, a confirmed time, and a prepared follow-up."
  },
  {
    slug: "gmail", number: "03", name: "Gmail", eyebrow: "EMAIL FOLLOW-THROUGH", title: "Send the right details while they still matter.", summary: "Carry confirmations and follow-ups from a customer request into a clear, timely email.", intro: "A conversation can move quickly. A clear email gives the customer a place to return to for the time, details, or next steps they agreed on.", phoneTitle: "Booking confirmed", phoneSub: "Gmail · Sent just now", screen: "email",
    steps: ["The next step is confirmed", "The useful details are prepared", "The customer receives a clear email"],
    sections: [
      { heading: "Give every email a reason to arrive", paragraphs: ["Email is most useful when it follows a clear moment in the customer journey: a booking has been made, someone needs a summary, or the next step should be easy to find later.", "A workflow can use that moment to prepare a confirmation or follow-up with the details your team wants the customer to have."] },
      { heading: "Keep the message consistent and personal", paragraphs: ["A good template handles the repeated structure—the greeting, appointment details, and sign-off—while leaving room for the information that makes this message relevant to this customer.", "Teams can define what should be included and whether a person reviews the email before it goes out. That helps keep routine communication consistent without taking people out of the loop."] },
      { heading: "Connect the inbox to the rest of the work", paragraphs: ["A Gmail follow-up can be part of a larger workflow. A booking from Calendly can supply the appointment details; a WhatsApp conversation can start the journey; and a Zoho record can keep the customer context together.", "The handoff is complete when the customer has what they need and the team can see what was sent."] },
    ], takeaway: "Email automation works best when it turns an important moment into a message the customer can actually use."
  },
  {
    slug: "zoho", number: "04", name: "Zoho", eyebrow: "CRM AUTOMATION", title: "Keep the customer context where your team needs it.", summary: "Move the details from a conversation or booking into a useful, up-to-date Zoho record.", intro: "Customer details are easy to lose between a message, a meeting, and a follow-up. A CRM workflow helps bring those moments together in the record your team already uses.", phoneTitle: "Contact updated", phoneSub: "Zoho CRM · Synced", screen: "crm",
    steps: ["A useful detail is captured", "The right contact is updated", "The team sees the latest context"],
    sections: [
      { heading: "Capture context that helps the next conversation", paragraphs: ["A CRM record is more than a name and an email address. It can help a teammate see why someone got in touch, what has already happened, and what should happen next.", "A workflow can carry agreed customer details from WhatsApp, a Calendly booking, or a Gmail follow-up into Zoho, according to the fields and rules your team defines."] },
      { heading: "Keep updates useful and intentional", paragraphs: ["Not every message belongs in a customer record. Decide which details are useful to retain—such as a confirmed appointment or a requested follow-up—and shape the workflow around those details.", "If a record needs a person to check it first, include that review step. Clear rules help keep CRM updates relevant instead of filling the system with noise."] },
      { heading: "Make handoffs easier to pick up", paragraphs: ["When the record reflects the latest useful activity, a teammate can continue the conversation with more context. They can see that a booking was made, an email was sent, or a follow-up is still needed.", "Connected with WhatsApp, Calendly, and Gmail, Zoho can be the place where those customer moments come back together."] },
    ], takeaway: "A thoughtful CRM workflow helps the next person pick up the relationship without asking the customer to start over."
  },
];

export function automationIcon(slug: string) {
  return `/brand-icons/${slug}.svg`;
}
