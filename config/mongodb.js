import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()

export const dbConnect = async () => {
        try {
            await mongoose.connect(process.env.MONGO_URI)
            console.log("db started")
        } catch (error) {
            return res.status(500).json({messgae:"DB connection not found", error})
        }
}
