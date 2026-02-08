import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { AddToCartDTO, UpdateCartDTO, ResponseCartDTO } from "../dtos/cart.dto.js";
import cartService from "../services/cart.service.js";

export const get_cart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { items, summary } = await cartService.getCart(req.user.userId);

    res.status(200).send({
      success: true,
      message: "Cart retrieved successfully",
      data: {
        items: items.map((item: any) => new ResponseCartDTO(item).toJSON()),
        summary,
      },
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const add_to_cart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const dto = new AddToCartDTO(req.body);
    const error = dto.validate();
    if (error) {
      return res.status(400).send({
        success: false,
        message: error,
      });
    }

    const cartItem = await cartService.addToCart(req.user.userId, dto);
    const response = new ResponseCartDTO(cartItem);

    res.status(201).send({
      success: true,
      message: "Item added to cart",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const update_cart_item = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { cartId } = req.params;
    const dto = new UpdateCartDTO(req.body);

    const error = dto.validate();
    if (error) {
      return res.status(400).send({
        success: false,
        message: error,
      });
    }

    const cartItem = await cartService.updateCartItem(req.user.userId, cartId, dto);
    const response = new ResponseCartDTO(cartItem);

    res.status(200).send({
      success: true,
      message: "Cart item updated",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const remove_from_cart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { cartId } = req.params;
    const result = await cartService.removeFromCart(req.user.userId, cartId);

    res.status(200).send({
      success: true,
      message: "Item removed from cart",
      data: result,
    });
  } catch (error: any) {
    res.status(404).send({
      success: false,
      message: error.message,
    });
  }
};

export const clear_cart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const result = await cartService.clearCart(req.user.userId);

    res.status(200).send({
      success: true,
      message: "Cart cleared successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_cart_count = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const count = await cartService.getCartCount(req.user.userId);

    res.status(200).send({
      success: true,
      message: "Cart count retrieved",
      data: { count },
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};