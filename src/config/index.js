import dotenv from "dotenv";

dotenv.config();

export default {
    MONGO_URL: process.env.MONGO_URL,
    PORT: process.env.PORT || 8080,
    JWT_SECRET: process.env.JWT_SECRET,
    SESSION_SECRET: process.env.SESSION_SECRET,
    EMAIL: process.env.EMAIL,
    PASSWORD: process.env.PASSWORD
}
