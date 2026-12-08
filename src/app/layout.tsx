import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fredoka";
import "@/styles/globals.css";
import { AppProviders } from "@/components/layout/AppProviders";
import { TopBar, BottomBar } from "@/components/layout/TopBar";
import { asset } from "@/utils/base";

export const metadata: Metadata = {
  title: "Zeke's Little Genius World",
  description: "A magical learning world made just for Zeke.",
  manifest: asset("/manifest.webmanifest"),
  applicationName: "Zeke's World",
  appleWebApp: { capable: true, title: "Zeke's World", statusBarStyle: "default" },
  icons: { icon: asset("/icons/icon-192.png"), apple: asset("/icons/apple-touch-icon.png") },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffb627",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>
          <TopBar />
          <main id="main" className="pb-28 pt-1 lg:pb-10">
            {children}
          </main>
          <BottomBar />
        </AppProviders>
      </body>
    </html>
  );
}
