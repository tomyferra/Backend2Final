import passport from "passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import config from "../../config/index.js";
import { userService } from "../../services/user-service.js";

const strategyConfig = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: config.JWT_SECRET,
};

const verifyToken = async (jwt_payload, done) => {
    try {
        if (!jwt_payload) return done(null, false, { messages: "Usuario no encontrado" });

        // Fetch the full user from the DB using the ID from the token
        const user = await userService.getUserById(jwt_payload.id);

        if (!user) return done(null, false, { messages: "Usuario no existe" });

        return done(null, user);
    } catch (error) {
        return done(error);
    }
};

passport.use("jwt", new Strategy(strategyConfig, verifyToken));