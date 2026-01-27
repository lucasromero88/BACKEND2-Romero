import userModel from '../models/User.js';

export default class UserDAO {
    async get(params) {
        return await userModel.findOne(params).lean();
    }

    async getAll() {
        return await userModel.find().select('-password').lean();
    }

    async create(userData) {
        return await userModel.create(userData);
    }

    async update(id, userData) {
        return await userModel.findByIdAndUpdate(id, userData, { new: true });
    }

    async delete(id) {
        return await userModel.findByIdAndDelete(id);
    }
}