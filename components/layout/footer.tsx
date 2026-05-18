import Link from "next/link";

import FooterMenu from "components/layout/footer-menu";
import LogoSquare from "components/logo-square";
import { getMenu } from "lib/shopify";
import { storeConfig } from "lib/storefront";
import { Suspense } from "react";

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2023 + (currentYear > 2023 ? `-${currentYear}` : "");
  const skeleton =
    "w-full h-6 animate-pulse rounded-sm bg-neutral-200 dark:bg-neutral-700";
  const menu = await getMenu("next-js-frontend-footer-menu");
  const copyrightName = storeConfig.name;

  return (
    <footer className="mt-12 text-sm text-brand-ink/70 dark:text-white/70">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 border-t border-neutral-200/80 px-6 py-12 text-sm md:flex-row md:gap-12 md:px-4 min-[1320px]:px-0 dark:border-white/10">
        <div className="max-w-sm">
          <Link
            className="flex items-center gap-3 text-brand-ink md:pt-1 dark:text-white"
            href="/"
          >
            <LogoSquare size="sm" />
            <span className="text-sm font-semibold uppercase tracking-[0.18em]">
              {storeConfig.name}
            </span>
          </Link>
          <p className="mt-4 text-base font-medium text-brand-ink dark:text-white">
            {storeConfig.tagline}
          </p>
          <p className="mt-2 leading-6">{storeConfig.footerBlurb}</p>
        </div>
        <Suspense
          fallback={
            <div className="flex h-[188px] w-[200px] flex-col gap-2">
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
            </div>
          }
        >
          <FooterMenu menu={menu} />
        </Suspense>
        <div className="md:ml-auto md:max-w-sm">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-brand-accent">
            Curated for the daily lead
          </p>
          <p className="mt-3 leading-6">
            Leather, reflective, and weather-ready gear built to look as good as
            it performs.
          </p>
          <Link
            className="mt-5 inline-flex h-10 items-center rounded-full bg-brand-primary px-5 text-sm font-medium text-white"
            href="/search"
          >
            Shop the collection
          </Link>
        </div>
      </div>
      <div className="border-t border-neutral-200/80 py-6 text-sm dark:border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2 px-4 md:flex-row md:gap-4 md:px-4 min-[1320px]:px-0">
          <p>
            &copy; {copyrightDate} {copyrightName}
            {copyrightName.length && !copyrightName.endsWith(".")
              ? "."
              : ""}{" "}
            All rights reserved.
          </p>
          <p>{storeConfig.tagline}</p>
          <p className="md:ml-auto">
            <Link href="/search" className="text-brand-primary hover:underline">
              Browse all essentials
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
