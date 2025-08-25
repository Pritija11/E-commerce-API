import { success } from "zod/v4";
import { Product } from "../Models/product.js";

//  add product

export const addProduct = async (req, res) => {
  try {
    let product = await Product.create(req.body);
    res.json({ message: "Product added successfully", product, success: true });
  } catch (error) {
    res.json({ error: error.message, success: false });
  }
};

// get product

export const getAllProducts = async (req, res) => {
  try {
    let products = await Product.find({});
    if (!products) {
      return res.json({ message: "No products found", success: false });
    }
    res.json({ message: "Products fetched successfully", products, success: true });
  } catch (error) {
    res.json({ error: error.message, success: false });
  }
};

// get product by id
export const getProductById = async (req, res) => {
  const id = req.params.id;
  try {
    let products = await Product.findById(id);
    if (!products) {
      return res.json({ message: "Invalid id", success: false });
    }
    res.json({ message: "Products fetched successfully", products, success: true });
  } catch (error) {
    res.json({ error: error.message, success: false });
  }
};

// update product

export const updateProductById = async (req, res) => {
  const id = req.params.id;
  try {
    let products = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!products) {
      return res.json({ message: "Invalid id", success: false });
    }
    res.json({ message: "Products updated successfully", products, success: true });
  } catch (error) {
    res.json({ error: error.message, success: false });
  }
};

// delete product
export const deleteProductById = async(req, res)=>{
    const id = req.params.id;
  try {
    let products = await Product.findByIdAndDelete(id);
    if (!products) {
      return res.json({ message: "Invalid id", success: false });
    }
    res.json({ message: "Products deleted successfully", products, success: true });
  } catch (error) {
    res.json({ error: error.message, success: false });
  }
}
