import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvoiceTax — Real-time Tax Calculations for Freelancers",
  description: "Automatically calculates taxes, deductions, and quarterly estimates as you create invoices. Built for freelance developers and consultants."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="01e50840-bd55-497d-8545-b667a6ddce36"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
