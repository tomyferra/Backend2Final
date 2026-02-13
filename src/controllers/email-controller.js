import { transporter } from "../services/email-service.js";
import { template } from "../utils/email-template.js";
import config from "../config/index.js";
import jwt from "jsonwebtoken";

export const sendGmail = async (req, res, next) => {
    try {
        const { dest, name } = req.body;

        // Generate a token for password reset (expires in 1h)
        const token = jwt.sign({ email: dest }, config.JWT_SECRET, { expiresIn: '1h' });

        // Build the reset link (pointing to a route we'll define)
        const resetLink = `${req.protocol}://${req.get('host')}/api/users/reset-password?token=${token}`;

        const emailConfig = {
            from: config.EMAIL,
            to: dest,
            subject: "Restablecer contraseña - Coderhouse",
            html: template(name, resetLink),
        };
        await transporter.sendMail(emailConfig);
        res.json({ status: "success", message: "Correo de restablecimiento enviado" });
    } catch (error) {
        next(error);
    }
};
