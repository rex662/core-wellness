export type Maybe<T> = T | null;

export type Connection<T> = { edges: Array<{ node: T }> };

export type Money = { amount: string; currencyCode: string };

export type Image = {
  url: string;
  altText: Maybe<string>;
  width: Maybe<number>;
  height: Maybe<number>;
};

export type SelectedOption = { name: string; value: string };

export type ProductOption = { id: string; name: string; values: string[] };

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: SelectedOption[];
  price: Money;
  compareAtPrice: Maybe<Money>;
  image: Maybe<Image>;
  sellingPlanAllocations: SellingPlanAllocation[];
};

export type SellingPlanAllocation = {
  sellingPlan: { id: string };
  priceAdjustments: Array<{ price: Money }>;
};

export type SellingPlan = {
  id: string;
  name: string;
  description: Maybe<string>;
  recurringDeliveries: boolean;
};

export type SellingPlanGroup = {
  name: string;
  sellingPlans: SellingPlan[];
};

export type SEO = { title: Maybe<string>; description: Maybe<string> };

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  requiresSellingPlan: boolean;
  options: ProductOption[];
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  featuredImage: Maybe<Image>;
  images: Image[];
  variants: ProductVariant[];
  sellingPlanGroups: SellingPlanGroup[];
  seo: SEO;
  tags: string[];
  updatedAt: string;
  productType: string;
  /** Metafield custom.subtitle, e.g. "28 strips · Four weeks of daily care" */
  subtitle: Maybe<{ value: string }>;
  /** Standard Shopify review metafields, filled by most review apps. */
  rating: Maybe<{ value: string }>;
  ratingCount: Maybe<{ value: string }>;
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  seo: SEO;
  updatedAt: string;
};

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  sellingPlanAllocation: Maybe<{ sellingPlan: { id: string; name: string } }>;
  merchandise: {
    id: string;
    title: string;
    selectedOptions: SelectedOption[];
    image: Maybe<Image>;
    product: { handle: string; title: string };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money; totalTaxAmount: Maybe<Money> };
  lines: CartLine[];
};

/* Raw API shapes (connections not yet flattened) */
export type ShopifyVariant = Omit<ProductVariant, "sellingPlanAllocations"> & {
  sellingPlanAllocations: Connection<SellingPlanAllocation>;
};

export type ShopifyProduct = Omit<Product, "images" | "variants" | "sellingPlanGroups"> & {
  images: Connection<Image>;
  variants: Connection<ShopifyVariant>;
  sellingPlanGroups: Connection<{ name: string; sellingPlans: Connection<SellingPlan> }>;
};

export type ShopifyCart = Omit<Cart, "lines"> & { lines: Connection<CartLine> };

export type UserError = { field: Maybe<string[]>; message: string };
