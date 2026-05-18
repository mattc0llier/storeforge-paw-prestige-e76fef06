import { Carousel } from "components/carousel";
import { ThreeItemGrid } from "components/grid/three-items";
import Footer from "components/layout/footer";
import { storeConfig, storefrontProducts } from "lib/storefront";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const heroProduct =
  storefrontProducts.find(
    (product) => product.handle === storeConfig.heroProductHandle,
  ) ?? storefrontProducts[0];

export const metadata: Metadata = {
  description: storeConfig.homepageSubheading,
  openGraph: {
    type: "website",
    title: storeConfig.name,
    description: storeConfig.homepageSubheading,
    images: [
      {
        url: heroProduct.imageUrl,
        alt: heroProduct.imageAlt,
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-(--breakpoint-2xl) gap-10 px-4 pb-10 pt-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-brand-primary">
            {storeConfig.tagline}
          </p>
          <h1 className="mt-5 text-5xl font-medium tracking-tight text-brand-ink sm:text-6xl dark:text-white">
            {storeConfig.homepageHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-brand-ink/75 dark:text-white/75">
            {storeConfig.homepageSubheading}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/search"
              className="inline-flex items-center rounded-full bg-brand-primary px-6 py-3 text-sm font-medium text-white shadow-lg shadow-brand-primary/20"
            >
              Shop essentials
            </Link>
            <Link
              href="#featured"
              className="inline-flex items-center rounded-full border border-brand-primary/15 bg-white/70 px-6 py-3 text-sm font-medium text-brand-ink backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              Featured picks
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {storeConfig.homeHighlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-3xl border border-white/70 bg-white/70 px-4 py-5 text-sm font-medium text-brand-ink shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                {highlight}
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/70 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-white/5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image
              src={heroProduct.imageUrl}
              alt={heroProduct.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-brand-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.3em] text-brand-sand/80">
                Featured carry
              </p>
              <h2 className="mt-2 text-3xl font-medium">{heroProduct.title}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">
                {heroProduct.description}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="featured" className="pb-2">
        <div className="mx-auto flex max-w-(--breakpoint-2xl) items-end justify-between gap-4 px-4 pb-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-accent">
              Curated essentials
            </p>
            <h2 className="mt-2 text-3xl font-medium text-brand-ink dark:text-white">
              Built for polished daily walks.
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden text-sm font-medium text-brand-primary sm:inline-flex"
          >
            Browse all
          </Link>
        </div>
        <ThreeItemGrid />
      </section>
      <section className="pb-6">
        <div className="mx-auto max-w-(--breakpoint-2xl) px-4 pb-5 pt-4">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-accent">
            Daily rotation
          </p>
          <h2 className="mt-2 text-3xl font-medium text-brand-ink dark:text-white">
            More walk-ready details.
          </h2>
        </div>
        <Carousel />
      </section>
      <Footer />
    </>
  );
}
