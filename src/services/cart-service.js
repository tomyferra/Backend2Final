import { cartRepository } from "../repositories/cart-repository.js";
import { businessService } from "./business-service.js";
import { userService } from "./user-service.js";
import { orderRepository } from "../repositories/order-repository.js";
import { v4 as uuid } from 'uuid';

class CartService {
    constructor(repository) {
        this.repository = repository;
    }

    getAll = async () => {
        try {
            return await this.repository.getAll();
        } catch (error) {
            throw new Error(error);
        }
    };

    getById = async (id) => {
        try {
            const cart = await this.repository.getById(id);
            if (!cart) throw new Error("Carrito no encontrado");
            return cart;
        } catch (error) {
            throw error;
        }
    };

    create = async (body) => {
        try {
            const cart = await this.repository.create(body);
            if (!cart) throw new Error("Error al crear el carrito");
            return cart;
        } catch (error) {
            throw error;
        }
    };

    update = async (id, body) => {
        try {
            const cart = await this.repository.update(id, body);
            if (!cart) throw new Error("Carrito no encontrado para actualizar");
            return cart;
        } catch (error) {
            throw error;
        }
    };

    delete = async (id) => {
        try {
            const cart = await this.repository.delete(id);
            if (!cart) throw new Error("Carrito no encontrado para eliminar");
            return cart;
        } catch (error) {
            throw error;
        }
    };

    // REFACTOR THIS 
    purchase = async (id) => {
        try {
            const cart = await this.repository.getById(id);
            if (!cart) throw new Error("Carrito no encontrado");

            const { user, business, products } = cart;
            if (!user) throw new Error("Carrito no tiene usuario asignado");
            if (!business) throw new Error("Carrito no tiene negocio asignado");

            const businessId = business._id || business;
            const userId = user._id || user;

            const orderProducts = []
            const negocio = await businessService.getById(businessId);
            if (!negocio) throw new Error("Negocio no encontrado");

            let productsNotProcessed = []
            let amount = 0

            for (const item of products) {
                if (!item.productId) continue;

                const prod = negocio.products.id(item.productId) ||
                    negocio.products.find(p => p._id.toString() === item.productId.toString());

                if (!prod) {
                    console.log(`Producto ${item.productId} no encontrado en el negocio`);
                    productsNotProcessed.push(item.productId);
                    continue;
                }

                if (prod.stock < item.quantity) {
                    productsNotProcessed.push(item.productId);
                    console.log(`Stock insuficiente para el producto ${prod.name}`);
                    continue;
                }

                prod.stock -= item.quantity;
                amount += prod.price * item.quantity;

                orderProducts.push({
                    productId: prod._id,
                    name: prod.name,
                    quantity: item.quantity,
                    unitPrice: prod.price
                });
            }

            if (orderProducts.length === 0) {
                return {
                    message: "No se pudieron comprar productos debido a problemas de stock",
                    productsNotProcessed
                };
            }

            await businessService.update(businessId, { products: negocio.products });

            const userObject = await userService.getUserById(userId);
            if (!userObject) throw new Error("Usuario asociado al carrito no encontrado");

            const order = await orderRepository.create({
                orderNumber: uuid(),
                user: userId,
                business: businessId,
                products: orderProducts,
                amount: Number(amount.toFixed(2)),
                purchaser: userObject.email
            });

            await userService.addOrderToUser(userId, order._id);

            const purchasedIds = orderProducts.map(p => p.productId.toString());
            const remainingProducts = cart.products.filter(item =>
                !item.productId || !purchasedIds.includes(item.productId.toString())
            );

            await this.repository.update(id, { products: remainingProducts });

            return { order, productsNotProcessed };
        } catch (error) {
            console.error("Error al comprar:", error.message);
            throw new Error(error.message);
        }
    }
}

export const cartService = new CartService(cartRepository);