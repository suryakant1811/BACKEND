import express from "express"
import { addProduct, deleteProduct, showProduct, updateProduct} from "../controllers/productController.js"

const productRouter = express.Router()

productRouter.get("/", showProduct)
productRouter.post("/add", addProduct)
productRouter.post("/update/:id", updateProduct)
productRouter.delete("/delete/:id", deleteProduct)

export default productRouter