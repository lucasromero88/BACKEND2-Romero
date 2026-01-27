import productModel from '../models/Products.js'; 

export default class ProductDAO {
    async getAll() { return await productModel.find().lean(); }
    async getById(id) { return await productModel.findById(id).lean(); }
    async create(data) { return await productModel.create(data); }
    async update(id, data) { return await productModel.findByIdAndUpdate(id, data, { new: true }); }
    async delete(id) { return await productModel.findByIdAndDelete(id); }
}