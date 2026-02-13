import { Router } from "express";
import { cartController } from "../controllers/cart-controller.js";
import { verifyRole } from "../middlewares/verify-role.js";
import { passportCall } from "../middlewares/passport/passport-call.js";

const router = Router();

router.get("/", cartController.getAll);
router.get("/:id", cartController.getById);
router.put("/:id", passportCall('jwt'), verifyRole('user'), cartController.update);
router.delete("/:id", cartController.delete);
router.post("/:id/purchase", passportCall('jwt'), verifyRole('user'), cartController.purchase);

export default router;