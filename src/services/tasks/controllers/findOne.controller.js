import { findOneTaskData } from "../services/find.service.js";



export async function findOneTask(req, res) {
  try {
    const {id} = req.params;

    const sigleTask = await findOneTaskData(id);

    return res.status(200).json({
      data: sigleTask || [],
      message: "Task fetch success",
    });
  } catch (error) {
    res.status(400).json({
      message: "Task fetch failed",
      error: error,
    });
  }
}
