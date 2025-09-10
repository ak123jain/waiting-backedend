import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.models.js";

export const verifyjwt = async(req , _ , next) =>{
    try {

        console.log("token iiiii 💕💕",req.header("Authorization"));
        

         const token1 = req.cookies.accessToken || req.header("Authorization").replace("Bearer ", "")
         console.log("token 😘😘😘" , token1);

        // const token = req.header("Authorization").replace("Bearer ", "");

        if (!token1) {
            console.log("token is not found 💕💕💕 provided");
        }

        const decoded = jwt.verify(token1, process.env.ACCESS_TOKEN_SECRET);
        console.log("token is verified 😍😍😍😍😍" , decoded);


        const user = await User.findById(decoded.id).select("-password -refreshToken");

        if (!user) {
            console.log("user is not found 💕💕💕");
        }

        console.log("user is found and added to req object 😍😍😍😍😍" , user);
        

        req.user = user;

        next();

    } catch (error) {
        throw new ApiError(401, "unauthorized beataaa😒😒😒😒")
    }
}

export const isSuperAdmin = (req, res, next) => {

  if (!req.user || !req.user.Role.includes("superadmin")) {
    throw new ApiError(403, "Only superadmin can perform this action ❌");
  }

  next();
  
};