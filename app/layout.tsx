import { CartProvider } from "components/cart/cart-context";
import { Navbar } from "components/layout/navbar";
import { WelcomeToast } from "components/welcome-toast";
import { GeistSans } from "geist/font/sans";
import { getCart } from "lib/shopify";
import { storeConfig } from "lib/storefront";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import type { Metadata } from "next";
import "./globals.css";
import { baseUrl } from "lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: storeConfig.name,
    template: `%s | ${storeConfig.name}`,
  },
  description: storeConfig.description,
  openGraph: {
    type: "website",
    siteName: storeConfig.name,
    title: storeConfig.name,
    description: storeConfig.homepageSubheading,
  },
  twitter: {
    card: "summary_large_image",
    title: storeConfig.name,
    description: storeConfig.homepageSubheading,
  },
  robots: {
    follow: true,
    index: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Don't await the fetch, pass the Promise to the context provider
  const cart = getCart();

  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="bg-brand-sand text-brand-ink selection:bg-brand-primary selection:text-white dark:bg-[#20262a] dark:text-[#f7f5ea] dark:selection:bg-brand-accent dark:selection:text-white">
        <CartProvider cartPromise={cart}>
          <Navbar />
          <main className="min-h-screen pb-12 pt-2 md:pt-4">
            {children}
            <Toaster closeButton />
            <WelcomeToast />
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
