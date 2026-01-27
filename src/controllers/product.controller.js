import ProductDAO from '../daos/Product.dao.js';
import ProductRepository from '../repositories/Product.repository.js';

const productDAO = new ProductDAO();
const productService = new ProductRepository(productDAO);

export const getProducts = async (req, res) => {
    const products = await productService.getProducts();
    res.json({ status: "success", payload: products });
};

export const createProduct = async (req, res) => {
    try {
        const newProduct = await productService.createProduct(req.body);
        res.status(201).json({ status: "success", payload: newProduct });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
};

export const updateProduct = async (req, res) => {
    const { pid } = req.params;
    const updated = await productService.updateProduct(pid, req.body);
    res.json({ status: "success", payload: updated });
};