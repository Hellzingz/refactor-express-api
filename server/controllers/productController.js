import {
  getAllProductsQuery,
  getProductByIdQuery,
  createProductQuery,
  updateProductQuery,
  deleteProductQuery,
} from "../services/productService.js";

export const getAllProducts = async (req, res) => {
  try {
    const name = req.query.keywords;
    const category = req.query.category;
    const allProducts = await getAllProductsQuery(name, category);
    return res.json({ data: allProducts });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const getProductById = async (req, res) => {
  const { productId } = req.params;
  try {
    const productById = await getProductByIdQuery(productId);

    return res.json({ data: productById });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const createProduct = async (req, res) => {
  try {
    const productData = req.body;
    const newProductData = await createProductQuery(productData);
    return res.json({
      message: `Product Id ${newProductData.insertedId} has been created successfully`,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productData = req.body;
    const { productId } = req.params.id;
    await updateProductQuery(productId, productData);
    return res.json({
      message: `Movie record ${productId} has been updated successfully`,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params.id;

    await deleteProductQuery(productId);

    return res.json({
      message: `Movie record ${productId} has been deleted successfully`,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
};
