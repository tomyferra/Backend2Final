import BaseRepository from "./base-repository.js";
import { userDao } from "../daos/user-dao.js";

class UserRepository extends BaseRepository {
    constructor(dao) {
        super(dao)
    }

    getUserById = async (id) => {
        try {
            return await this.dao.getUserById(id);
        } catch (error) {
            throw new Error(error);
        }
    }

    addOrderToUser = async (userId, orderId) => {
        try {
            return await this.dao.update(userId, { $push: { pedidos: orderId } })
        } catch (error) {
            throw new Error(error);
        }
    }

    removeOrderFromUser = async (userId, orderId) => {
        try {
            return await this.dao.update(userId, { $pull: { pedidos: orderId } })
        } catch (error) {
            throw new Error(error);
        }
    }

    addCartToUser = async (userId, cartId) => {
        try {
            return await this.dao.update(userId, { $push: { cart: cartId } })
        } catch (error) {
            throw new Error(error);
        }
    }

    removeCartFromUser = async (userId, cartId) => {
        try {
            return await this.dao.update(userId, { $pull: { cart: cartId } })
        } catch (error) {
            throw new Error(error);
        }
    }

    getByEmail = async (email) => {
        try {
            return await this.dao.getByEmail(email);
        } catch (error) {
            throw new Error(error);
        }
    }
}

export const userRepository = new UserRepository(userDao);