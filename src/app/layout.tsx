import type { Metadata, Viewport } from "next";
import "@fontsource-variable/mona-sans";
import "./globals.css";
import { LayoutController } from "@/controllers/layout.controller";
import { site } from "@/models/site.model";
import { CardTilt } from "@/views/components/CardTilt";
import { LoadingScreen } from "@/views/components/LoadingScreen";
import { PageStart } from "@/views/components/PageStart";
import { SiteFooter } from "@/views/components/SiteFooter";
import { SiteHeader } from "@/views/components/SiteHeader";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.academy}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#dfeafd" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <PageStart />
        <LoadingScreen />
        <SiteHeader {...LayoutController.index()} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <CardTilt />
      </body>
    </html>
  );
}
