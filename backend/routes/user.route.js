import express from "express";
import { registerUser, loginUser, logoutUser, getUser, googleAuth, updateProfile } from "../controllers/user.controller.js";
import { protectedApi } from "../Authentication/auth.js";

let userRouter = express.Router()

userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)
userRouter.post("/google-auth", googleAuth)
userRouter.get("/logout", protectedApi, logoutUser)
userRouter.get("/getuser", protectedApi, getUser)
userRouter.put("/update-profile", protectedApi, updateProfile)

export default userRouter