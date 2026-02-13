import MongoDao from "./mongo-dao.js";
import { CartModel } from "../models/cart.models.js";

class CartDao extends MongoDao {
    constructor(model) {
        super(model);
    }

    getAll = async () => {
        try {
            return await this.model.find().populate('user business');
        } catch (error) {
            throw new Error(error);
        }
    }

    getById = async (id) => {
        try {
            return await this.model.findById(id).populate('user business');
        } catch (error) {
            throw new Error(error);
        }
    }

    update = async (id, body) => {
        try {
            return await this.model.findByIdAndUpdate(id, body, { new: true }).populate('business');
        } catch (error) {
            throw new Error(error);
        }
    }
}

export const cartDao = new CartDao(CartModel);
