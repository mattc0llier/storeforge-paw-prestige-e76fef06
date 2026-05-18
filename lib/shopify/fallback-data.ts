import { DEFAULT_OPTION } from "lib/constants";
import { storeConfig, storefrontProducts } from "lib/storefront";
import { Collection, Menu, Page, Product } from "./types";

const productImageSize = {
  width: 1600,
  height: 1600,
};

const collectionProductHandles = {
  "": storefrontProducts.map((product) => product.handle),
  leashes: ["luxury-dog-leash"],
  harnesses: ["stylish-harness"],
  safety: ["reflective-dog-collar"],
  "hidden-homepage-featured-items": [
    "luxury-dog-leash",
    "stylish-harness",
    "reflective-dog-collar",
  ],
  "hidden-homepage-carousel": [
    "stylish-harness",
    "reflective-dog-collar",
    "luxury-dog-leash",
  ],
} as const;

const collectionOrder = storefrontProducts.map((product) => product.handle);
const productRank = new Map(
  collectionOrder.map((handle, index) => [handle, index]),
);

const createProduct = (
  product: (typeof storefrontProducts)[number],
): Product => {
  const featuredImage = {
    url: product.imageUrl,
    altText: product.imageAlt,
    ...productImageSize,
  };
  const variantId = `fallback-variant-${product.handle}`;

  return {
    id: `fallback-product-${product.handle}`,
    handle: product.handle,
    availableForSale: true,
    title: product.title,
    description: product.description,
    descriptionHtml: `<p>${product.description}</p>`,
    options: [
      {
        id: `fallback-option-${product.handle}`,
        name: "Title",
        values: [DEFAULT_OPTION],
      },
    ],
    priceRange: {
      maxVariantPrice: {
        amount: product.price,
        currencyCode: product.currencyCode,
      },
      minVariantPrice: {
        amount: product.price,
        currencyCode: product.currencyCode,
      },
    },
    variants: [
      {
        id: variantId,
        title: DEFAULT_OPTION,
        availableForSale: true,
        selectedOptions: [
          {
            name: "Title",
            value: DEFAULT_OPTION,
          },
        ],
        price: {
          amount: product.price,
          currencyCode: product.currencyCode,
        },
      },
    ],
    featuredImage,
    images: [featuredImage],
    seo: {
      title: `${product.title} | ${storeConfig.name}`,
      description: product.description,
    },
    tags: [],
    updatedAt: product.updatedAt,
  };
};

const fallbackProducts = storefrontProducts.map(createProduct);
const productByHandle = new Map(
  fallbackProducts.map((product) => [product.handle, product]),
);
const productByVariantId = new Map(
  fallbackProducts.flatMap((product) =>
    product.variants.map((variant) => [variant.id, product] as const),
  ),
);

const createCollection = ({
  handle,
  title,
  description,
}: {
  handle: string;
  title: string;
  description: string;
}): Collection => ({
  handle,
  title,
  description,
  seo: {
    title: `${title} | ${storeConfig.name}`,
    description,
  },
  path: handle ? `/search/${handle}` : "/search",
  updatedAt: storefrontProducts[0].updatedAt,
});

const allCollections = {
  "": createCollection({
    handle: "",
    title: "All",
    description:
      "Curated walking essentials with a clean, elevated point of view.",
  }),
  leashes: createCollection({
    handle: "leashes",
    title: "Leashes",
    description: "Leather-forward leads made for polished everyday walks.",
  }),
  harnesses: createCollection({
    handle: "harnesses",
    title: "Harnesses",
    description: "Structured harnesses that balance comfort and style.",
  }),
  safety: createCollection({
    handle: "safety",
    title: "Safety",
    description: "Reflective details for confident low-light outings.",
  }),
  "hidden-homepage-featured-items": createCollection({
    handle: "hidden-homepage-featured-items",
    title: "Featured",
    description: "Featured homepage products.",
  }),
  "hidden-homepage-carousel": createCollection({
    handle: "hidden-homepage-carousel",
    title: "Carousel",
    description: "Homepage carousel products.",
  }),
} satisfies Record<string, Collection>;

const sortProducts = (
  products: Product[],
  sortKey?: string,
  reverse?: boolean,
  order?: string[],
) => {
  const orderRank = order
    ? new Map(order.map((handle, index) => [handle, index]))
    : productRank;
  const sorted = [...products].sort((firstProduct, secondProduct) => {
    switch (sortKey) {
      case "PRICE":
        return (
          Number(firstProduct.priceRange.maxVariantPrice.amount) -
          Number(secondProduct.priceRange.maxVariantPrice.amount)
        );
      case "CREATED_AT":
        return (
          new Date(firstProduct.updatedAt).getTime() -
          new Date(secondProduct.updatedAt).getTime()
        );
      case "BEST_SELLING":
      case "RELEVANCE":
      default:
        return (
          (orderRank.get(firstProduct.handle) ?? 0) -
          (orderRank.get(secondProduct.handle) ?? 0)
        );
    }
  });

  return reverse ? sorted.reverse() : sorted;
};

export function getFallbackCollections(): Collection[] {
  return [
    allCollections[""],
    allCollections.leashes,
    allCollections.harnesses,
    allCollections.safety,
  ];
}

export function getFallbackCollection(handle: string): Collection | undefined {
  return allCollections[handle as keyof typeof allCollections];
}

export function getFallbackCollectionProducts({
  collection,
  reverse,
  sortKey,
}: {
  collection: string;
  reverse?: boolean;
  sortKey?: string;
}): Product[] {
  const productHandles =
    collectionProductHandles[
      collection as keyof typeof collectionProductHandles
    ];

  if (!productHandles) {
    return [];
  }

  const products = productHandles
    .map((handle) => productByHandle.get(handle))
    .filter(Boolean) as Product[];

  return sortProducts(products, sortKey, reverse, [...productHandles]);
}

export function getFallbackMenu(handle: string): Menu[] {
  if (handle === "next-js-frontend-header-menu") {
    return [
      { title: "Shop", path: "/search" },
      { title: "Leashes", path: "/search/leashes" },
      { title: "Safety", path: "/search/safety" },
    ];
  }

  if (handle === "next-js-frontend-footer-menu") {
    return [
      { title: "Shop", path: "/search" },
      { title: "Harnesses", path: "/search/harnesses" },
      { title: "Safety", path: "/search/safety" },
    ];
  }

  return [];
}

export function getFallbackPage(_handle: string): Page | undefined {
  return undefined;
}

export function getFallbackPages(): Page[] {
  return [];
}

export function getFallbackProduct(handle: string): Product | undefined {
  return productByHandle.get(handle);
}

export function getFallbackProductByVariantId(
  variantId: string,
): Product | undefined {
  return productByVariantId.get(variantId);
}

export function getFallbackProductRecommendations(
  productId: string,
): Product[] {
  return fallbackProducts.filter((product) => product.id !== productId);
}

export function getFallbackProducts({
  query,
  reverse,
  sortKey,
}: {
  query?: string;
  reverse?: boolean;
  sortKey?: string;
}): Product[] {
  const normalizedQuery = query?.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? fallbackProducts.filter(
        (product) =>
          product.title.toLowerCase().includes(normalizedQuery) ||
          product.description.toLowerCase().includes(normalizedQuery),
      )
    : fallbackProducts;

  return sortProducts(filteredProducts, sortKey, reverse);
}
