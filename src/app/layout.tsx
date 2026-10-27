import type { Metadata, Viewport } from "next";
import { Comfortaa } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { SiteEnd } from "@/components/layout/SiteEnd";

// The Apneista wordmark is set in Comfortaa, so the whole site speaks in it.
const comfortaa = Comfortaa({
  subsets: ["latin", "latin-ext"],
  variable: "--font-comfortaa",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Apneista · Freediving & Yoga School in Amed, Bali",
    template: "%s · Apneista Freediving Bali",
  },
  description:
    "Friendly, non-competitive freediving courses, training, trips and yoga on the beach in Amed, Bali. Beginner to instructor.",
  // The share image is app/opengraph-image.jpg (JPEG on purpose: not every crawler reads WebP).
  openGraph: {
    type: "website",
    siteName: site.fullName,
  },
};

export const viewport: Viewport = {
  themeColor: "#020b16",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={comfortaa.variable} suppressHydrationWarning>
      <head>
        {/* Lets CSS hold intro elements back only when scripts will animate them in. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <BookingProvider>
          <SmoothScroll />
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-foam focus:px-5 focus:py-3 focus:text-abyss"
          >
            Skip to content
          </a>
          <Header />
          {/* Content starts below the fixed, opaque header: nothing ever sits under it. */}
          <div id="content" className="pt-(--nav-h)">
            {children}
            <SiteEnd />
          </div>
        </BookingProvider>
      </body>
    </html>
  );
}
