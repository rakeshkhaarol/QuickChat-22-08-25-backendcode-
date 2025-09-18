import express from 'express'
import { Login, signUp, updateProfile } from '../controllers/userController.js'
import { CheckAuth, protectRoute } from '../meddleware/Auth.js'


export const userRouter = express.Router()

userRouter.post("/signup", signUp)
userRouter.post("/login", Login)
userRouter.put("/update_profile", protectRoute, updateProfile)
userRouter.put("/check", protectRoute, CheckAuth)




