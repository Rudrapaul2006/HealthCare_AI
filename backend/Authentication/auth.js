import jwt from "jsonwebtoken";
import { userModel } from "../models/user.model.js";

export let protectedApi = async (req, res, next) => {
    try {
        let token = req.cookies?.token

        if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login"
            })
        }

        let decoded = jwt.verify(token, process.env.JWT_SECRET )
        let userId = decoded.id || decoded._id
        let user = await userModel.findById(userId).select("-password")

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found"
            })
        }

        req.id = user._id
        req.user = user
        next()

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.name === "TokenExpiredError" ? "Session expired. Please login again." : "Invalid authentication token.",
        })
    }
}