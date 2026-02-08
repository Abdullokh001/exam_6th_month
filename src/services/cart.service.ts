import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import { AddToCartDTO, UpdateCartDTO } from "../dtos/cart.dto.js";

export class CartService {
  async getCart(userId: string) {
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [{ model: Product }],
    });

    let totalPrice = 0;
    let totalQuantity = 0;

    const items = cartItems.map((item: any) => {
      const price = item.Product.discountPrice || item.Product.price;
      const itemTotal = price * item.quantity;
      totalPrice += itemTotal;
      totalQuantity += item.quantity;

      return {
        ...item.toJSON(),
        itemTotal,
      };
    });

    return {
      items,
      summary: {
        totalQuantity,
        totalPrice,
        itemCount: items.length,
      },
    };
  }

  async addToCart(userId: string, dto: AddToCartDTO) {
    const product = await Product.findByPk(dto.productId);
    if (!product) {
      throw new Error("Product not found");
    }

    if (product.stock < dto.quantity) {
      throw new Error("Insufficient stock");
    }

    const existingCartItem = await Cart.findOne({
      where: { userId, productId: dto.productId },
    });

    if (existingCartItem) {
      const newQuantity = existingCartItem.quantity + dto.quantity;
      if (product.stock < newQuantity) {
        throw new Error("Insufficient stock");
      }
      await existingCartItem.update({ quantity: newQuantity });
      return existingCartItem;
    }

    const cartItem = await Cart.create({
      userId,
      productId: dto.productId,
      quantity: dto.quantity,
    } as any);

    return cartItem;
  }

  async updateCartItem(userId: string, cartId: string, dto: UpdateCartDTO) {
    const cartItem = await Cart.findByPk(cartId);

    if (!cartItem || cartItem.userId !== userId) {
      throw new Error("Cart item not found");
    }

    const product = await Product.findByPk(cartItem.productId);
    if (product && product.stock < dto.quantity) {
      throw new Error("Insufficient stock");
    }

    await cartItem.update(dto.toDatabase() as any);
    return cartItem;
  }

  async removeFromCart(userId: string, cartId: string) {
    const cartItem = await Cart.findByPk(cartId);

    if (!cartItem || cartItem.userId !== userId) {
      throw new Error("Cart item not found");
    }

    await cartItem.destroy();
    return { id: cartId };
  }

  async clearCart(userId: string) {
    await Cart.destroy({
      where: { userId },
    });

    return { success: true };
  }

  async getCartCount(userId: string) {
    const count = await Cart.count({
      where: { userId },
    });

    return count;
  }
}

export default new CartService();