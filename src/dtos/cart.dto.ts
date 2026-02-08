export class AddToCartDTO {
  productId: string;
  quantity: number;

  constructor(data: any) {
    this.productId = data.productId || "";
    this.quantity = Number(data.quantity) || 1;
  }

  validate(): string | null {
    if (!this.productId) return "Product ID is required";
    if (this.quantity < 1) return "Quantity must be at least 1";
    if (!Number.isInteger(this.quantity)) return "Quantity must be an integer";
    return null;
  }

  toDatabase() {
    return {
      productId: this.productId,
      quantity: this.quantity,
    };
  }
}

export class UpdateCartDTO {
  quantity: number;

  constructor(data: any) {
    this.quantity = Number(data.quantity) || 1;
  }

  validate(): string | null {
    if (this.quantity < 1) return "Quantity must be at least 1";
    if (!Number.isInteger(this.quantity)) return "Quantity must be an integer";
    return null;
  }

  toDatabase() {
    return {
      quantity: this.quantity,
    };
  }
}

export class ResponseCartDTO {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  product?: any;

  constructor(cart: any) {
    this.id = cart.id;
    this.userId = cart.userId;
    this.productId = cart.productId;
    this.quantity = cart.quantity;
    this.product = cart.Product;
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      productId: this.productId,
      quantity: this.quantity,
      product: this.product,
    };
  }
}