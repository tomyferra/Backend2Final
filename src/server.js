import express from "express";
import passport from "passport";
import "./middlewares/passport/passport-jwt-headers.js";
import { connectDB } from "./config/db-connection.js";
import config from "./config/index.js";
import router from "./routes/index.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());
connectDB().then(() => console.log("DB Connected")).catch((error) => console.log(error))

app.use('/api', router);

app.listen(config.PORT, () => {
    console.log(`Server running on port ${config.PORT}`);
})
