import mongoose from "mongoose";
import Tasks from "../model/task.schema.js";

export async function findOneTaskData(id) {
  console.log({id});
  const userData = await Tasks.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
        isDeleted: false,
      },
    },
  ]);
  return userData;
}
