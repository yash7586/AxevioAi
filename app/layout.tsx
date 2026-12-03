import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axevio AI — WhatsApp, Calendly, Gmail & Zoho Automation",
  description: "Axevio AI connects WhatsApp, Calendly, Gmail, and Zoho with practical automations that keep conversations, bookings, and customer records in sync.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
