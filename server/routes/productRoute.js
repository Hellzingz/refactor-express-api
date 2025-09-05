import express from "express";
import { validateProduct } from "../middlewares/productValidation.js";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const productRoute = express.Router();

productRoute.get("/", getAllProducts);

productRoute.get("/:id", getProductById);

productRoute.post("/", validateProduct, createProduct);

productRoute.put("/:id", validateProduct, updateProduct);

productRoute.delete("/:id", deleteProduct);

export default productRoute;
