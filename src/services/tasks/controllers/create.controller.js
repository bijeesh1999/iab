import { createTask } from "../services/create.service.js";


export async function createNewTask(req, res) {
  try {
    const body = req.body;

    const TaskData = await createTask(body);

    return res.status(200).json({
      data: TaskData,
      message: "Task created success",
    });

  } catch (error) {
    res.status(400).json({
        message:"task create error",
        error:error
    })
  }
}
