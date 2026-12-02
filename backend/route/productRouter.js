
import express from "express";

import {
    getProducts,
    addProduct,
    getProduct,
    updateProduct,
    deleteProduct
} from "../controller/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", addProduct);
router.get("/:id", getProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
