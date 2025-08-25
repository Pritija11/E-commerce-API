import express from 'express';
import { addToCart, removeProductFromCart, userCart, clearCart, decreaseProductQuantity } from '../controllers/cart.js';
import { isAuthenticated } from '../Middlewares/Auth.js';
import { get } from 'mongoose';

const router = express.Router();

// add to cart

router.post('/add', isAuthenticated, addToCart);

// get user cart

router.get('/user', isAuthenticated, userCart);

// remove product from cart
router.delete('/remove/:productId', isAuthenticated, removeProductFromCart);

// clear cart
router.delete('/clear', isAuthenticated, clearCart);

// decrese product quantity in cart
router.post('/--qty', isAuthenticated, decreaseProductQuantity);

export default router;