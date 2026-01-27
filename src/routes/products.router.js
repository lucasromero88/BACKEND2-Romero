

import { Router } from 'express';
import { isUserLoggedIn, checkAdmin } from '../middleware/auth.js';
import { getProducts, createProduct, updateProduct } from '../controllers/product.controller.js';

const productsRouter = Router();

productsRouter.post('/', isUserLoggedIn, checkAdmin, createProduct);
productsRouter.put('/:pid', isUserLoggedIn, checkAdmin, updateProduct);


productsRouter.get('/', getProducts);

export default productsRouter;