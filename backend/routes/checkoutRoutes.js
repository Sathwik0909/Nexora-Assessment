import { Router } from "express";
import { checkout } from "../controllers/cartController.js";

const router = Router();

router.post("/", checkout); // /api/checkout

export default router;
