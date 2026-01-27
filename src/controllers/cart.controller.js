import CartDAO from '../daos/Cart.dao.js';
import ProductDAO from '../daos/Product.dao.js'; 
import { ticketModel } from '../models/Ticket.js';

const cartDAO = new CartDAO();
const productDAO = new ProductDAO();

export const purchaseCart = async (req, res) => {
    const { cid } = req.params;
    const cart = await cartDAO.getById(cid);
    
    if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });

    let totalAmount = 0;
    const unprocressedProducts = [];

    for (const item of cart.products) {
        const product = item.product;
        const quantity = item.quantity;

        
        if (product.stock >= quantity) {
            
            product.stock -= quantity;
            await productDAO.update(product._id, { stock: product.stock });
            totalAmount += product.price * quantity;
        } else {
            
            unprocressedProducts.push(item);
        }
    }

    
    if (totalAmount > 0) {
        await ticketModel.create({
            amount: totalAmount,
            purchaser: req.user.email 
        });
    }

    
    await cartDAO.update(cid, { products: unprocressedProducts });

    res.json({
        status: "success",
        message: "Compra procesada",
        unprocressed: unprocressedProducts.map(p => p.product._id)
    });
};

export const addProductToCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await cartDAO.getById(cid); 
        
        if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

        
        const productIndex = cart.products.findIndex(p => p.product._id.toString() === pid);
        if (productIndex !== -1) {
            cart.products[productIndex].quantity++;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cartDAO.update(cid, { products: cart.products });
        
        
        res.json({ status: "success", message: "Producto agregado correctamente" });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};