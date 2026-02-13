import { Router } from 'express';
import { passportCall } from "../middlewares/passport/passport-call.js";
import { verifyRole } from "../middlewares/verify-role.js";
import { userController } from '../controllers/user-controller.js';

const router = Router();

router.get("/current", passportCall('jwt'), verifyRole('admin'), userController.getCurrentUser);

export default router;