import cartModel from '../models/Carts.js';



export default class CartDAO {
    
    async create(data) {
        return await cartModel.create(data);
    }

    async getById(id) {
        return await cartModel.findById(id).populate('products.product').lean(); 
    }

    async update(id, cartData) {
        return await cartModel.findByIdAndUpdate(id, cartData, { new: true });
    }
}