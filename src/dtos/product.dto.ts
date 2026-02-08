export class CreateProductDTO {
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  sku: string;
  images: string[];
  specs?: Record<string, any>;

  constructor(data: any) {
    this.name = data.name || "";
    this.slug = data.slug || "";
    this.description = data.description || "";
    this.price = Number(data.price) || 0;
    this.discountPrice = data.discountPrice ? Number(data.discountPrice) : undefined;
    this.stock = Number(data.stock) || 0;
    this.sku = data.sku || "";
    this.images = Array.isArray(data.images) ? data.images : [];
    this.specs = data.specs || {};
  }

  validate(): string | null {
    if (!this.name || this.name.length < 3) return "Product name must be at least 3 characters";
    if (!this.slug) return "Slug is required";
    if (!this.description) return "Description is required";
    if (this.price <= 0) return "Price must be greater than 0";
    if (this.stock < 0) return "Stock cannot be negative";
    if (!this.sku) return "SKU is required";
    return null;
  }

  toDatabase() {
    return {
      name: this.name,
      slug: this.slug,
      description: this.description,
      price: this.price,
      discountPrice: this.discountPrice,
      stock: this.stock,
      sku: this.sku,
      images: this.images,
      specs: this.specs,
    };
  }
}

export class UpdateProductDTO {
  name?: string;
  slug?: string;
  description?: string;
  price?: number;
  discountPrice?: number;
  stock?: number;
  sku?: string;
  images?: string[];
  specs?: Record<string, any>;

  constructor(data: any) {
    this.name = data.name;
    this.slug = data.slug;
    this.description = data.description;
    this.price = data.price ? Number(data.price) : undefined;
    this.discountPrice = data.discountPrice ? Number(data.discountPrice) : undefined;
    this.stock = data.stock ? Number(data.stock) : undefined;
    this.sku = data.sku;
    this.images = Array.isArray(data.images) ? data.images : undefined;
    this.specs = data.specs;
  }

  hasUpdates(): boolean {
    return Object.values(this).some((val) => val !== undefined);
  }

  toDatabase() {
    const obj: any = {};
    if (this.name !== undefined) obj.name = this.name;
    if (this.slug !== undefined) obj.slug = this.slug;
    if (this.description !== undefined) obj.description = this.description;
    if (this.price !== undefined) obj.price = this.price;
    if (this.discountPrice !== undefined) obj.discountPrice = this.discountPrice;
    if (this.stock !== undefined) obj.stock = this.stock;
    if (this.sku !== undefined) obj.sku = this.sku;
    if (this.images !== undefined) obj.images = this.images;
    if (this.specs !== undefined) obj.specs = this.specs;
    return obj;
  }
}

export class ResponseProductDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  sku: string;
  images: string[];
  specs?: Record<string, any>;
  rating: number;
  reviewCount: number;
  isActive: boolean;

  constructor(product: any) {
    this.id = product.id;
    this.name = product.name;
    this.slug = product.slug;
    this.description = product.description;
    this.price = product.price;
    this.discountPrice = product.discountPrice;
    this.stock = product.stock;
    this.sku = product.sku;
    this.images = product.images;
    this.specs = product.specs;
    this.rating = product.rating;
    this.reviewCount = product.reviewCount;
    this.isActive = product.isActive;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      slug: this.slug,
      description: this.description,
      price: this.price,
      discountPrice: this.discountPrice,
      stock: this.stock,
      sku: this.sku,
      images: this.images,
      specs: this.specs,
      rating: this.rating,
      reviewCount: this.reviewCount,
      isActive: this.isActive,
    };
  }

  toSummary() {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      discountPrice: this.discountPrice,
      image: this.images[0] || null,
      rating: this.rating,
    };
  }
}