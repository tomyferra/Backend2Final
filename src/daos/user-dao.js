import MongoDao from "./mongo-dao.js";
import { UserModel } from "../models/users.models.js";

class UserDao extends MongoDao {
    constructor(model) {
        super(model);
    }

    getAll = async () => {
        try {
            return await this.model.find().populate([
                { path: 'pedidos' },
                { path: 'cart', populate: { path: 'business' } }
            ]);
        } catch (error) {
            throw new Error(error);
        }
    }

    getUserById = async (id) => {
        try {
            return await this.model.findById(id).populate([
                { path: 'pedidos' },
                { path: 'cart', populate: { path: 'business' } }
            ]);
        } catch (error) {
            throw new Error(error);
        }
    }

    getByEmail = async (email) => {
        try {
            return await this.model.findOne({ email });
        } catch (error) {
            throw new Error(error);
        }
    }
}

export const userDao = new UserDao(UserModel);