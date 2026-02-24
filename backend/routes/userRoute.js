import express from 'express'
import authUser from '../middleware/authUser.js'
import {registerUser,loginUser,getProfile,updateProfile,forgotPassword}  from '../controller/userController.js'



const userRouter = express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.post('/forgot-password',forgotPassword)
userRouter.get('/profile',authUser,getProfile)
userRouter.put('/update-profile',authUser,updateProfile)




export default userRouter