import express from 'express';

import {
    getProducts,
    getProduct,
    addProduct,
    removeProduct
} from '../controllers/products.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/create', addProduct);
router.delete('/:id', removeProduct);

export default router;