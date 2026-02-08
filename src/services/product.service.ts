import Product from "../models/product.model.js";
import { CreateProductDTO, UpdateProductDTO, ResponseProductDTO } from "../dtos/product.dto.js";
import { Op } from "sequelize";

export class ProductService {
  async getAllProducts(page: number = 1, limit: number = 10, search: string = "") {
    const offset = (page - 1) * limit;
    const where: any = { isActive: true };

    if (search) {
      where.name = { [Op.iLike]: `%${search}%` };
    }

    const { count, rows } = await Product.findAndCountAll({
      where,
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    return {
      products: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getProductById(id: string) {
    const product = await Product.findByPk(id);
    if (!product) {
      throw new Error("Product not found");
    }
    return product;
  }

  async createProduct(dto: CreateProductDTO) {
    const existingProduct = await Product.findOne({
      where: { sku: dto.sku },
    });

    if (existingProduct) {
      throw new Error("Product with this SKU already exists");
    }

    const product = await Product.create(dto.toDatabase() as any);
    return product;
  }

  async updateProduct(id: string, dto: UpdateProductDTO) {
    const product = await Product.findByPk(id);
    if (!product) {
      throw new Error("Product not found");
    }

    if (dto.sku) {
      const existingSKU = await Product.findOne({
        where: { sku: dto.sku },
      });

      if (existingSKU && existingSKU.id !== id) {
        throw new Error("SKU already in use");
      }
    }

    await product.update(dto.toDatabase() as any);
    return product;
  }

  async deleteProduct(id: string) {
    const product = await Product.findByPk(id);
    if (!product) {
      throw new Error("Product not found");
    }

    await product.destroy();
    return { id };
  }

  async getFeaturedProducts(limit: number = 10) {
    const products = await Product.findAll({
      where: { isActive: true },
      order: [["rating", "DESC"]],
      limit,
    });

    return products;
  }
}

export default new ProductService();