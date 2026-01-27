

import { Router } from 'express';
import { isUserLoggedIn, checkUser } from '../middleware/auth.js';
import { purchaseCart, addProductToCart } from '../controllers/cart.controller.js'; 

const cartsRouter = Router();


cartsRouter.post('/:cid/product/:pid', isUserLoggedIn, checkUser, addProductToCart);

cartsRouter.post('/:cid/purchase', isUserLoggedIn, purchaseCart);

export default cartsRouter;