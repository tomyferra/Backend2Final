import { Router } from "express";
import { userController } from "../controllers/user-controller.js";
import { passportCall } from "../middlewares/passport/passport-call.js";
import { verifyRole } from "../middlewares/verify-role.js";

const router = Router();

router.get("/", userController.getAll);
router.get("/:id", userController.getById);
router.post("/", userController.create);
router.delete("/:id", passportCall('jwt'), verifyRole('admin'), userController.delete);
router.post('/login', userController.login);
router.post('/reset-password', userController.resetPassword);

export default router;