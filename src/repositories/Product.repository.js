export default class ProductRepository {
    constructor(dao) { this.dao = dao; }
    async getProducts() { return await this.dao.getAll(); }
    async getProductById(id) { return await this.dao.getById(id); }
    async createProduct(data) { return await this.dao.create(data); }
    async updateProduct(id, data) { return await this.dao.update(id, data); }
}