import express from "express";
import * as productController from "../controllers/productController.js"

const router = express.Router()

router.get("/produtos", productController.index)
router.get("/produtos/:id", productController.show)
router.post("/produtos", productController.create)
export default router