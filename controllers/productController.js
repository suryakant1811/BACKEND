import { productModel as productdb } from "../models/productModels.js";

export const addProduct = async (req, res) => {
    try {
        const item = req.body
        console.log(item)
        const data = await productdb.insertOne(item)
        return res.status(200).json({message:"Added product", success:true, data})
    } catch (error) {
        return res.status(401).json({message:"addproduct api fail", error})
    }
}

export const showProduct = async (req, res) => {
    try {
        const item = await productdb.find()
        return res.status(201).json({message:"all product", success:true, item})
    } catch (error) {
        return res.status(401).json({message:"showProduct api fail", error})
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const item = await productdb.findByIdAndDelete(req.params.id)
        return res.status(201).json({message:"deleted product", success:true})
    } catch (error) {
        return res.status(401).json({message:"showProduct api fail", error})
    }
}


export const updateProduct = async (req, res) => {
    try {
        const {name, price} = req.body
        const item = await productdb.findByIdAndUpdate(req.params.id,{
        name, price            
        },{new: true})
        return res.status(201).json({message:"updated product", success:true})
    } catch (error) {
        return res.status(401).json({message:"showProduct api fail", error})
    }
}