import { Response, NextFunction, Request } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { CreateProductDTO, UpdateProductDTO, ResponseProductDTO } from "../dtos/product.dto.js";
import productService from "../services/product.service.js";

export const get_all_products = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = (req.query.search as string) || "";

    const { products, pagination } = await productService.getAllProducts(page, limit, search);
    const response = products.map((p) => new ResponseProductDTO(p).toSummary());

    res.status(200).send({
      success: true,
      message: "Products retrieved successfully",
      data: response,
      pagination,
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_product_by_id = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    const response = new ResponseProductDTO(product);

    res.status(200).send({
      success: true,
      message: "Product retrieved successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(404).send({
      success: false,
      message: error.message,
    });
  }
};

export const create_product = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const dto = new CreateProductDTO(req.body);
    const error = dto.validate();
    if (error) {
      return res.status(400).send({
        success: false,
        message: error,
      });
    }

    const product = await productService.createProduct(dto);
    const response = new ResponseProductDTO(product);

    res.status(201).send({
      success: true,
      message: "Product created successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const update_product = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const dto = new UpdateProductDTO(req.body);

    if (!dto.hasUpdates()) {
      return res.status(400).send({
        success: false,
        message: "No fields to update",
      });
    }

    const product = await productService.updateProduct(id, dto);
    const response = new ResponseProductDTO(product);

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

export const delete_product = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await productService.deleteProduct(id);

    res.status(200).send({
      success: true,
      message: "Product deleted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(404).send({
      success: false,
      message: error.message,
    });
  }
};

export const get_featured_products = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const products = await productService.getFeaturedProducts(limit);
    const response = products.map((p) => new ResponseProductDTO(p).toSummary());

    res.status(200).send({
      success: true,
      message: "Featured products retrieved",
      data: response,
    });
  } catch (error: any) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};