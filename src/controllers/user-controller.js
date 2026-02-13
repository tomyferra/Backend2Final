import { userService } from "../services/user-service.js";
import UserDTO from '../dtos/user-dto.js';

class UserController {
    constructor(service) {
        this.service = service;
    }

    getAll = async (req, res, next) => {
        try {
            const users = await this.service.getAll();
            res.status(200).json(users);
        } catch (error) {
            next(error);
        }
    };

    getById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const user = await this.service.getUserById(id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    };

    create = async (req, res, next) => {
        try {
            const body = req.body;
            const user = await this.service.create(body);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    };

    delete = async (req, res, next) => {
        try {
            const { id } = req.params;
            const user = await this.service.delete(id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    };

    getCurrentUser = async (req, res, next) => {
        try {
            const userDTO = new UserDTO(req.user);
            res.send(userDTO)
        } catch (error) {
            next(error);
        }
    }

    login = async (req, res, next) => {
        try {
            const { email, password } = req.body;
            const { user, token } = await this.service.login(email, password);

            res.status(200).json({
                status: "success",
                message: "Login successful",
                token,
                user
            });
        } catch (error) {
            next(error);
        }
    }

    resetPassword = async (req, res, next) => {
        try {
            const { token } = req.query;
            const { password } = req.body;

            await this.service.resetPassword(token, password);

            res.json({ status: "success", message: "Contraseña restablecida exitosamente" });
        } catch (error) {
            next(error);
        }
    }
}

export const userController = new UserController(userService);