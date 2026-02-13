import { cartService } from "../services/cart-service.js";

class CartController {
    constructor(service) {
        this.service = service;
    }

    getAll = async (req, res, next) => {
        try {
            const carts = await this.service.getAll();
            res.status(200).json(carts);
        } catch (error) {
            next(error);
        }
    };

    getById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await this.service.getById(id);
            res.status(200).json(cart);
        } catch (error) {
            next(error);
        }
    };

    create = async (req, res, next) => {
        try {
            const body = req.body;
            const cart = await this.service.create(body);
            res.status(201).json(cart);
        } catch (error) {
            next(error);
        }
    };

    update = async (req, res, next) => {
        try {
            const { id } = req.params;
            const body = req.body;
            const cart = await this.service.update(id, body);
            res.status(200).json(cart);
        } catch (error) {
            next(error);
        }
    };

    purchase = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await this.service.purchase(id);
            res.status(200).json(cart);
        } catch (error) {
            next(error);
        }
    };

    delete = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await this.service.delete(id);
            res.status(200).json(cart);
        } catch (error) {
            next(error);
        }
    };
}

export const cartController = new CartController(cartService);