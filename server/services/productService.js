import { db } from "../utils/db.js";
import ProductReposity from "../repositories/productRepository.js";

export const getAllProductsQuery = async (name, category) => {
  const query = {};
  if (name) {
    query.name = new RegExp(name, "i");
  }
  if (category) {
    query.category = new RegExp(category, "i");
  }
  return await ProductReposity.findAll(query);
};

export const getProductByIdQuery = async (id) => {
  return await ProductReposity.findById(id);
};

export const createProductQuery = async (productData) => {
  const dataWithStamp = { ...productData, created_at: new Date() };
  return await ProductReposity.create(dataWithStamp);
};

export const updateProductQuery = async (productId, productData) => {
  const dataWithStamp = { ...productData, created_at: new Date() };
  return await ProductReposity.update({ productId }, { $set: dataWithStamp });
};

export const deleteProductQuery = async (productId) => {
  return await ProductReposity.delete(productId);
};
