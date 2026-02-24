import { userModel as userDB } from "../models/userModel.js";

export const addUser = async(req, res) => { 
    try {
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
        return res.status(500).json({message:"Error in addUser api", error})
    }
}