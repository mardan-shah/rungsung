import type {
  ProductCategory,
  ProductColor,
  ProductDetailView,
  ProductImage,
  ProductStatus,
  ProductType,
} from "@/types/commerce";

export type ProductAdminListItem = {
  id: string;
  slug: string;
  title: string;
  type: ProductType;
  category: ProductCategory;
  status: ProductStatus;
  price?: number;
  startingPrice?: number;
  featured: boolean;
  stockLabel?: string;
  updatedAt: string;
};

export type ProductEditorValues = {
  id?: string;
  slug: string;
  title: string;
  subtitle?: string;
  type: ProductType;
  category: ProductCategory;
  description: string;
  price?: number;
  startingPrice?: number;
  status: ProductStatus;
  featured: boolean;
  tags: string[];
  collectionSlug?: string;
  leadTime?: string;
  stockLabel?: string;
  sizeOptions: string[];
  colorOptions: ProductColor[];
  fabricNotes?: string;
  careNotes?: string;
  coverImage: ProductImage;
  gallery: ProductDetailView["gallery"];
  details: string[];
};

export type ProductAdminRecord = ProductEditorValues & {
  id: string;
  updatedAt: string;
};

export type ProductMutationResult = {
  ok: boolean;
  error?: string;
  message?: string;
  product?: ProductAdminRecord;
};
