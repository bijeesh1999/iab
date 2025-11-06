import Router from "express";
import { createNewTask } from "../controllers/create.controller.js";
import { findTasks } from "../controllers/findAll.controller.js";
import { findOneTask } from "../controllers/findOne.controller.js";
import { updateOneTask } from "../controllers/update.controller.js";

const router = Router();

router.post("/create", createNewTask);
router.post("/list", findTasks);
router.post("/find/:id", findOneTask);
router.put("/update/:id", updateOneTask);
router.patch("/:id/status", updateOneTask);
router.post("/delete", updateOneTask);

export default router;
