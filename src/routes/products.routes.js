
import { Router } from "express"

import { addProduct, deleteProduct, getAllProducts, getProduct, updateProduct, updateProductTags } from "../controllers/ecommerce/product.controllers.js"

import { authMiddleware } from "../middlewares/auth.middleware.js"
import { isAdmin } from "../middlewares/roles/isAdmin.middleware.js"
import { validate } from "../middlewares/joi/schema.middleware.js"
import { productSchema } from "../validations/products.validation.js"

const router = Router()

router.get("/allProducts", getAllProducts)
router.get("/product", getProduct)

// admin
router.post("/addProduct", authMiddleware, isAdmin, validate(productSchema), addProduct)
router.put("/updateProduct/:id", authMiddleware, isAdmin, updateProduct)
router.put("/updateProductTags/:id", authMiddleware, isAdmin, updateProductTags)
router.delete("/deleteProduct/:id", authMiddleware, isAdmin, deleteProduct)

export default router