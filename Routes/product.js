import express from 'express';
import { addProduct, getAllProducts, getProductById, updateProductById, deleteProductById} from '../controllers/product.js';
import { de } from 'zod/v4/locales';

const router = express.Router();

// add product
router.post('/add', addProduct);

// get all products
router.get('/all', getAllProducts);

// get product by id
router.get('/:id', getProductById);

// update product by id
router.put('/:id', updateProductById);

// delete product by id
router.delete('/:id', deleteProductById);

export default router;