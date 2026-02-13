import { v4 as uuid } from 'uuid';
import { userService } from './user-service.js';
import { businessService } from './business-service.js';
import { orderRepository } from '../repositories/order-repository.js';

class OrderService {
    constructor(repository) {
        this.repository = repository;
    }

    getAll = async () => {
        try {
            return await this.repository.getAllOrders();
        } catch (error) {
            throw new Error(error);
        }
    }

    getOrderById = async (id) => {
        try {
            return await this.repository.getOrderById(id);
        } catch (error) {
            throw new Error(error);
        }
    }

    getAllOrders = async () => {
        try {
            return await this.repository.getAllOrders();
        } catch (error) {
            throw new Error(error);
        }
    }

    delete = async (id) => {
        try {
            const order = await this.repository.getOrderById(id);
            await userService.removeOrderFromUser(order.user, id);
            return await this.repository.delete(id);
        } catch (error) {
            throw new Error(error);
        }
    }

    update = async (id, body) => {
        try {
            return await this.repository.update(id, body);
        } catch (error) {
            throw new Error(error);
        }
    }

    deleteAll = async () => {
        try {
            const orders = await this.repository.getAllOrders();
            for (const order of orders) {
                await userService.removeOrderFromUser(order.user, order._id);

                await this.repository.delete(order._id);
            }
        } catch (error) {
            throw new Error(error);
        }
    }
}

export const orderService = new OrderService(orderRepository);