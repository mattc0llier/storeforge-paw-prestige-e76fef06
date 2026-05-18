export const storeConfig = {
  name: "Paw & Prestige",
  navName: "P&P",
  tagline: "Elevate Every Walk.",
  description:
    "A design-forward dog accessories shop specializing in durable walking essentials.",
  homepageHeadline: "Style Meets Durability for Your Best Friend.",
  homepageSubheading:
    "Discover our collection of premium walking essentials designed for fashionable canines.",
  footerBlurb:
    "Durable walking essentials for design-minded dog owners who want every outing to feel considered.",
  homeHighlights: [
    "Premium finishes",
    "Night-walk visibility",
    "Built for daily miles",
  ],
  heroProductHandle: "luxury-dog-leash",
} as const;

export const storefrontProducts = [
  {
    id: "luxury-dog-leash",
    handle: "luxury-dog-leash",
    title: "Premium Leather Dog Leash",
    description:
      "Crafted from high-quality leather, this leash combines durability and elegance, perfect for stylish walks with your canine companion.",
    price: "45.00",
    currencyCode: "USD",
    imageUrl:
      "https://pnfjajqha7vht6gv.public.blob.vercel-storage.com/stores/e76fef06-dd77-44c1-97dd-d1dabaafcab7/products/luxury-dog-leash.webp",
    imageAlt:
      "A premium leather dog leash showcased against a natural park backdrop.",
    updatedAt: "2026-05-18T00:00:00.000Z",
    collection: "leashes",
  },
  {
    id: "stylish-harness",
    handle: "stylish-harness",
    title: "Designer Dog Harness",
    description:
      "A chic dog harness that combines fashion and functionality, ensuring your pet walks in style while feeling secure.",
    price: "55.00",
    currencyCode: "USD",
    imageUrl:
      "https://pnfjajqha7vht6gv.public.blob.vercel-storage.com/stores/e76fef06-dd77-44c1-97dd-d1dabaafcab7/products/stylish-harness.webp",
    imageAlt:
      "A designer dog harness modeled by a dog in a trendy urban setting.",
    updatedAt: "2026-05-12T00:00:00.000Z",
    collection: "harnesses",
  },
  {
    id: "reflective-dog-collar",
    handle: "reflective-dog-collar",
    title: "Reflective Safety Dog Collar",
    description:
      "Ensure your dog's safety during night walks with this stylish reflective collar, combining visibility and comfort.",
    price: "30.00",
    currencyCode: "USD",
    imageUrl:
      "https://pnfjajqha7vht6gv.public.blob.vercel-storage.com/stores/e76fef06-dd77-44c1-97dd-d1dabaafcab7/products/reflective-dog-collar.webp",
    imageAlt:
      "A reflective dog collar shown on a dog sitting near a dimly lit path.",
    updatedAt: "2026-05-06T00:00:00.000Z",
    collection: "safety",
  },
] as const;
