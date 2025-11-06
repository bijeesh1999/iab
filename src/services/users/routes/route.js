import Router from "express"
import { userSignUp } from "../controllers/create.controller.js";

const router = Router()

router.post("/signup", userSignUp);
// router.post("/login",loginUser);


export default router