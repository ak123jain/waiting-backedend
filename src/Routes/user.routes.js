 import { Router } from "express";
import { registerUser } from "../controller/user.controller.js";
   

const router = Router();

// Register
router.post("/registeruser",  registerUser);
 

export default router;