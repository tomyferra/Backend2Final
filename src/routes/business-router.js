import { Router } from "express";
import { businessController } from "../controllers/business-controller.js";
import { passportCall } from "../middlewares/passport/passport-call.js";
import { verifyRole } from "../middlewares/verify-role.js";

const router = Router();

router.get("/", businessController.getAll);
router.get("/:id", businessController.getById);
router.post("/", passportCall('jwt'), verifyRole('admin'), businessController.create);
router.put("/:id", passportCall('jwt'), verifyRole('admin'), businessController.update);
router.delete("/:id", passportCall('jwt'), verifyRole('admin'), businessController.delete);

export default router;