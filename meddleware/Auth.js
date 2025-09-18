import User from "../models/User.js";
import jwt from "jsonwebtoken"


export const protectRoute = async (req, res, next) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const token = req.headers.token;
        const user = await User.findById(decoded.userId).select("-password")

    if(!user)return res.json({ success: false, message: "User Not Found" })

req.user = user;
next();

    } catch (err) {
        console.log(err.message)
        return res.json({ success: false, message: err.message })
    }

}


//controller is chack authonticated user
export const CheckAuth = (req,res)=>{
    req.json({success:true,user:req.user});
}