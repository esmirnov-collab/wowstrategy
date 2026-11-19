import type { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppChrome } from "@/components/layout/app-chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "WOWBlogger Platform Strategy 2027",
  description: "Продуктовая стратегия, unit-экономика и финансовые пороги Platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark h-full">
      <body className="min-h-full bg-[var(--wb-navy)] font-sans antialiased">
        <TooltipProvider>
          <AppChrome>{children}</AppChrome>
        </TooltipProvider>
      </body>
    </html>
  );
}
