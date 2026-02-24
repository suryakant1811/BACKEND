import { userModel as userDB } from "../models/userModel.js";
import bcrypt from  "bcrypt"
import jwt from "jsonwebtoken"

export const addUser = async(req, res) => { 
    try {
        const hashPass = await bcrypt.hash(req.body.password, 12)
        req.body.password = hashPass
        const result = await userDB.create(req.body)
        return res.status(200).json({message:"User added",success:true,data:result})
    } catch (error) {
        return res.status(500).json({message:"Error in addUser api", error})
    }
}

export const showUsers = async(req, res) => { 
    try {
        const result = await userDB.find()
        res.send(result)
        return res.status(201).json({message:"Users",success:true,data:result})
    } catch (error) {
        return res.status(500).json({message:"Error in showUsers api", error})
    }
}

export const deleteUser = async(req, res) => { 
    try {
        const id = req.params.id
        const result = await userDB.findByIdAndDelete(id)
        return res.status(200).json({message:"User deleted",success:true})
    } catch (error) {
        return res.status(500).json({message:"Error in deleteUser api", error})
    }
}

export const login = async(req, res) => {
    try {
        const {email, password} = req.body
        if(!email || !password)  return res.status(404).json({message:"invalid credentials"})
        const user = await userDB.findOne({email})
        if(!user) return res.status(401).json({message:"User not found", success: true})
        const verifyUser = await bcrypt.compare(password, user.password)
        if(!verifyUser) return res.status(404).json({message:"password mismatch", success:false}) 
        const payload = {
            name: user.name,
            email: user.email,
            role: user.role    
        }
        const token = await jwt.sign(payload, process.env.SECRET, {expiresIn: "1h"})
        return res.status(200).json({message:"User loggenIn", success:true, token})
    } catch (error) {
         return res.status(500).json({message:"Error in login api", error})
    }
}