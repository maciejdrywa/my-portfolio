import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { ConsentBanner } from "@/components/ConsentBanner";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import siteData from "@/data/site";
import { getLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAnalyticsConfig } from "@/lib/analytics-config";
import { getPageTitle } from "@/lib/structured-data";
import { themeScript } from "@/lib/theme-script";
import {LightRays} from "@/components/ui/light-rays";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();

  const title = getPageTitle();

  return {
    metadataBase: new URL(siteData.url),
    title,
    description: dict.metadata.description,
    alternates: { canonical: "/" },
    // No `images` here: the opengraph-image file convention supplies og:image and twitter:image
    openGraph: {
      type: "website",
      url: "/",
      siteName: siteData.name,
      title,
      description: dict.metadata.description,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: dict.metadata.description,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Without an ID (or in development / on previews) there is no banner, no script and no request to Google
  const analytics = getAnalyticsConfig();
  const privacyPolicyUrl = siteData.privacyPolicyUrl;
  const analyticsTexts = (await getDictionary()).analytics;

  return (
    <html
      lang={await getLocale()}
      translate="no"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      // The theme script adds the "dark" class before React hydrates
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Fades out towards the bottom so the tinted hero background blends into the next section */}
        <LightRays color="gray" className="[mask-image:linear-gradient(to_bottom,#000_50%,transparent)]" />
        <Navbar />
        {children}
        <Footer showCookieSettings={Boolean(analytics)} />
        {analytics && privacyPolicyUrl && (
          <>
            <Analytics measurementId={analytics.measurementId} debug={analytics.debug} />
            <ConsentBanner texts={analyticsTexts} privacyPolicyUrl={privacyPolicyUrl} />
          </>
        )}
      </body>
    </html>
  );
}
