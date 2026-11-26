export const categorySlugs = [
  "informatique",
  "reseaux",
  "securite",
  "energie",
  "climatisation",
  "mobilier",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  solution: string;
};

export type Brand = {
  slug: string;
  name: string;
  detail: string;
};

export type Spec = {
  label: string;
  value: string;
};

export type ProductImage = {
  src: string;
  alt: string;
  position?: string;
};

export type Product = {
  slug: string;
  reference: string;
  name: string;
  category: CategorySlug;
  brand: string;
  summary: string;
  description: string;
  specs: Spec[];
  usages: string[];
  images: ProductImage[];
  featured?: boolean;
};

export type Solution = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  lead: string;
  needs: string[];
  approach: { title: string; text: string }[];
  deliverables: string[];
  audiences: string[];
  category: CategorySlug;
  image: string;
  imageAlt: string;
};

export type CatalogQuery = {
  q: string;
  category: string;
  brand: string;
};
