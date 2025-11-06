import Tasks from "../model/task.schema.js";

export const updateTaskById = async ({ _id, task }) => {
  console.log({ _id, task });

  const taskData = await Tasks.findByIdAndUpdate(
    _id,
    {
      $set: task,
    },
    { new: true }
  );

  return taskData;
};
