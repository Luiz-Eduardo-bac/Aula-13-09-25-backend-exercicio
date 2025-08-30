import express from "express";
import * as productController from "../controllers/productController.js"

const router = express.Router()

router.get("/produtos", productController.index)

export default router