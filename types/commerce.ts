export type ProductType = "ready_to_wear" | "custom";

export type ProductCategory =
  | "bridal"
  | "festive"
  | "casual"
  | "evening"
  | "pret"
  | "atelier";

export type ProductStatus = "draft" | "active" | "archived";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  positionX?: number;
  positionY?: number;
};

export type ProductCardItem = {
  id: string;
  slug: string;
  type: ProductType;
  category: ProductCategory;
  title: string;
  subtitle?: string;
  price?: number;
  startingPrice?: number;
  coverImage: ProductImage;
  tags: string[];
  status?: ProductStatus;
  featured?: boolean;
};

export type ProductDetailView = ProductCardItem & {
  description: string;
  gallery: ProductImage[];
  leadTime?: string;
  collectionSlug?: string;
  fabricNotes?: string;
  careNotes?: string;
  sizeOptions: string[];
  colorOptions: ProductColor[];
  details: string[];
  stockLabel?: string;
};

export type CartLineItem = {
  id: string;
  productId: string;
  slug: string;
  title: string;
  price: number;
  quantity: number;
  image: ProductImage;
  size?: string;
  color?: string;
  type: ProductType;
};
