import { Router } from "express";
import { getCart, addOrUpdateCart, removeFromCart, checkout } from "../controllers/cartController.js";

const router = Router();

// /api/cart
router.get("/", getCart);
router.post("/", addOrUpdateCart);
router.delete("/:id", removeFromCart);

// /api/checkout
router.post("/checkout", checkout);

export default router;
