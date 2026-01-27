
export default class UserRepository {
    constructor(dao) {
        this.dao = dao;
    }

    async getUser(email) {
        return await this.dao.get({ email });
    }

    async getUserById(id) {
        return await this.dao.get({ _id: id }); 
    }

    async createUser(userData) {
        return await this.dao.create(userData);
    }
}