import express from "express"
const app = express()
import dotenv from "dotenv"
dotenv.config()
import userRouter from "./routes/userRoutes.js"
import { dbConnect } from "./config/mongodb.js"
app.use(express.json())
app.use("/userApi", userRouter)

app.listen(process.env.PORT, ()=> {
    dbConnect()
    console.log(`Server is running on ${process.env.PORT}`)
})

