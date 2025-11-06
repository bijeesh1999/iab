import { Router } from "express";
import userRouter from "./services/users/routes/route.js"
import taskRouter from "./services/tasks/routes/route.js"


const router = Router()


router.use("/user",userRouter)
router.use("/task",taskRouter)

export default router