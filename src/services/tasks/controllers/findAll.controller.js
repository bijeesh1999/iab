import { findAllTasks } from "../services/findAll.service.js";

export async function findTasks(req, res) {
  try {
    const body = req.body;

    const getAlluserData = await findAllTasks(body);

    return res.status(200).json({
      data: getAlluserData || [],
      message: "user fetch success",
    });
  } catch (error) {
    res.status(400).json({
      message: "data fetch failed",
      error: error,
    });
  }
}
