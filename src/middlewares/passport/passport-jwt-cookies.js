import passport from "passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import config from "../../config/index.js";
import { userService } from "../../services/user-service.js";

const cookieExtractor = (req) => {
    return req.cookies.accessToken
}

const strategyConfig = {
    jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
    secretOrKey: config.JWT_SECRET
}

const verifyToken = async (jwt_payload, done) => {
    try {
        if (!jwt_payload) return done(null, false, { messages: "Usuario no encontrado" });
        const user = await userService.getUserById(jwt_payload.id);
        if (!user) return done(null, false, { messages: "Usuario no existe" });
        return done(null, user);
    } catch (error) {
        return done(error);
    }
};

passport.use("jwtCookies", new Strategy(strategyConfig, verifyToken));