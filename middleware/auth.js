import jwt from "jsonwebtoken"

export const authenticate =  (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        console.log(token)
        if(!token) return res.status(401).json({
            message:"token not found",
            success: false
        })
        const verifyUser =  jwt.verify(token,process.env.SECRET)
        req.user = verifyUser
        next()
        
    } catch (error) {
        return res.status(401).json({
            message:"error in authenticate middleware", 
            success:false
        })
    }
}   

export const authorize = (...roles)  => {
    return (req, res, next) => {
    try {
        if(roles.includes(req.user.role)){
            return next()
        }else {
            return res.status(403).json({
                message:"Unauthorized access",
                success:false
            })}
    } catch (error) {
        return res.status(500).json({
            message:"error in authorize middleware", 
            success:false
        })
    }}
}   


