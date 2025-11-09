import { Router } from "express";
import { CartController } from "../controllers/cart.controller";

const router = Router();

router.post("/", CartController.create);
router.get("/", CartController.getAll);
router.get("/:id", CartController.getOne);
router.put("/:id", CartController.update);
router.delete("/:id", CartController.delete);

export default router;
