import { addUser, showUsers, deleteUser, login } from "../controllers/userController.js";
import express from "express"
import { authenticate, authorize } from "../middleware/auth.js";

const userRouter = express.Router()

userRouter.get("/",authenticate, authorize("admin"), showUsers)
userRouter.post("/signup", addUser)
userRouter.delete("/deleteUser/:id", authenticate, authorize("admin"), deleteUser)
userRouter.post("/login", login)

export default userRouter

