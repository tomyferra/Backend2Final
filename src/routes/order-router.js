import { Router } from "express";
import { orderController } from "../controllers/order-controller.js";

const router = Router();

router.get("/", orderController.getAll);
router.get("/:id", orderController.getById);
router.put("/:id", orderController.update);
router.delete("/:id", orderController.delete);
router.delete("/", orderController.deleteAll);

export default router;