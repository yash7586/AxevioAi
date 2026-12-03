import type { Metadata } from "next";
import ContactLetter from "./contact-letter";

export const metadata: Metadata = {
  title: "Write to Axevio AI | Contact",
  description: "Tell the Axevio AI team which workflow your team would like to improve.",
};

export default function ContactPage() {
  return <ContactLetter />;
}
