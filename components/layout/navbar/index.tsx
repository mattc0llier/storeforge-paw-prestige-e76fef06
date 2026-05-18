import CartModal from "components/cart/modal";
import LogoSquare from "components/logo-square";
import { getMenu } from "lib/shopify";
import { storeConfig } from "lib/storefront";
import { Menu } from "lib/shopify/types";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";

export async function Navbar() {
  const menu = await getMenu("next-js-frontend-header-menu");

  return (
    <nav className="border-b border-neutral-200/80 bg-brand-sand/80 backdrop-blur-sm dark:border-white/10 dark:bg-[#20262a]/80">
      <div className="mx-auto flex max-w-(--breakpoint-2xl) items-center justify-between gap-3 px-4 py-4 lg:px-6">
        <div className="block flex-none md:hidden">
          <Suspense fallback={null}>
            <MobileMenu menu={menu} />
          </Suspense>
        </div>
        <div className="flex min-w-0 grow items-center">
          <div className="flex min-w-0 w-full md:w-1/3">
            <Link
              href="/"
              prefetch={true}
              className="mr-2 flex min-w-0 w-full items-center justify-center md:w-auto lg:mr-6"
            >
              <LogoSquare />
              <div className="ml-2 flex-none">
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-ink md:hidden dark:text-white">
                  {storeConfig.navName}
                </span>
                <span className="hidden whitespace-nowrap text-sm font-semibold uppercase tracking-[0.18em] text-brand-ink lg:block dark:text-white">
                  {storeConfig.name}
                </span>
              </div>
            </Link>
            {menu.length ? (
              <ul className="hidden gap-4 text-sm md:flex md:items-center lg:gap-6">
                {menu.map((item: Menu) => (
                  <li key={item.title}>
                    <Link
                      href={item.path}
                      prefetch={true}
                      className="text-brand-ink/70 underline-offset-4 hover:text-brand-primary hover:underline dark:text-white/70 dark:hover:text-white"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="hidden justify-center md:flex md:w-1/3">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div>
          <div className="flex justify-end md:w-1/3">
            <CartModal />
          </div>
        </div>
      </div>
    </nav>
  );
}
