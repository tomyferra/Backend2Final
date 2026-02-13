import { connect } from "mongoose";
import config from "./index.js";

export const connectDB = async () => {
    try {
        await connect(config.MONGO_URL)
    } catch (error) {
        console.log("Error al conectar a la base de datos", error)
    }
}