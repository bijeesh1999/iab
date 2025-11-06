import Tasks from "../model/task.schema.js";

export async function createTask(body) {
  const newUser = await Tasks.create(body);

  return newUser;
}
