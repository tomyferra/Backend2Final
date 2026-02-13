import { userRepository } from "../repositories/user-repository.js";
import { cartService } from "./cart-service.js";
import { hashPassword, isValidPassword } from "../utils/utils.js";
import UserDTO from "../dtos/user-dto.js";
import jwt from "jsonwebtoken";
import config from "../config/index.js";

class UserService {
    constructor(repository) {
        this.repository = repository;
    }

    create = async (body) => {
        try {
            const { products, ...userData } = body;
            if (userData.password) {
                userData.password = hashPassword(userData.password);
            }
            const cart = await cartService.create({ products: products || [] });
            const user = await this.repository.create({ ...userData, cart: cart._id });
            await cartService.update(cart._id, { user: user._id });
            return await this.repository.getUserById(user._id);
        } catch (error) {
            throw new Error(error);
        }
    }

    addOrderToUser = async (userId, orderId) => {
        try {
            return await this.repository.addOrderToUser(userId, orderId);
        } catch (error) {
            throw new Error(error);
        }
    }

    delete = async (id) => {
        try {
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

    getAll = async () => {
        try {
            return await this.repository.getAll();
        } catch (error) {
            throw new Error(error);
        }
    }

    getUserById = async (id) => {
        try {
            return await this.repository.getUserById(id);
        } catch (error) {
            throw new Error(error);
        }
    }

    getByEmail = async (email) => {
        try {
            return await this.repository.getByEmail(email);
        } catch (error) {
            throw new Error(error);
        }
    }

    removeOrderFromUser = async (userId, orderId) => {
        try {
            return await this.repository.removeOrderFromUser(userId, orderId);
        } catch (error) {
            throw new Error(error);
        }
    }

    login = async (email, password) => {
        try {
            if (!email || !password) {
                throw new Error("Email y contraseña son obligatorios");
            }

            const user = await this.repository.getByEmail(email);

            if (!user) {
                throw new Error("Usuario no encontrado");
            }

            if (!isValidPassword(user, password)) {
                throw new Error("Contraseña incorrecta");
            }

            const userDTO = new UserDTO(user);

            // Generate token in service
            const token = jwt.sign(
                { email: userDTO.email, role: userDTO.role, id: userDTO.id },
                config.JWT_SECRET,
                { expiresIn: '1h' }
            );

            return { user: userDTO, token };
        } catch (error) {
            throw new Error(error.message);
        }
    }

    resetPassword = async (token, password) => {
        try {
            if (!token) {
                throw new Error("Token es requerido");
            }

            if (!password || typeof password !== 'string') {
                throw new Error("La nueva contraseña es obligatoria");
            }

            let decoded;
            try {
                decoded = jwt.verify(token, config.JWT_SECRET);
            } catch (error) {
                throw new Error("El token ha expirado o es inválido. Por favor, solicita uno nuevo.");
            }

            const user = await this.repository.getByEmail(decoded.email);
            if (!user) {
                throw new Error("Usuario no encontrado");
            }

            // Check if the new password is same as the old one
            if (isValidPassword(user, password)) {
                throw new Error("La nueva contraseña no puede ser igual a la anterior");
            }

            // Hash the new password and update
            const newHashedPassword = hashPassword(password);
            return await this.repository.update(user._id, { password: newHashedPassword });
        } catch (error) {
            throw new Error(error.message);
        }
    }
}

export const userService = new UserService(userRepository);