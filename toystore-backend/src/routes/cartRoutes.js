import express from 'express';

import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
} from '../controllers/cartController.js';

const router = express.Router();

router.post('/add', addToCart);

router.get('/:userId', getCart);

router.delete('/:cartId', removeFromCart);

router.put('/:cartId', updateCartQuantity);

export default router;