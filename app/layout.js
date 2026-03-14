import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata = {
  title: "AutoTestGen AI",
  description:
    "AI-powered SaaS platform that scans web pages and generates production-ready automated test suites."
};

export default function RootLayout({ children }) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
