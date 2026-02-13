import MongoDao from "./mongo-dao.js";
import { OrderModel } from "../models/order.models.js";

class OrderDao extends MongoDao {
    constructor(model) {
        super(model);
    }

    getOrderById = async (id) => {
        try {
            const query = id.match(/^[0-9a-fA-F]{24}$/)
                ? { $or: [{ _id: id }, { orderNumber: id }] }
                : { orderNumber: id };

            return await this.model.findOne(query).populate('user business');
        } catch (error) {
            throw new Error(error);
        }
    }

    getAllOrders = async () => {
        try {
            return await this.model.find().populate('user business');
        } catch (error) {
            throw new Error(error);
        }
    }
}

export const orderDao = new OrderDao(OrderModel);
