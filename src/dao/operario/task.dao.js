import Task from "../../models/task.model.js";

export class TaskDao {
  async createTask(data) {
    const task = await Task.create(data);
    return task;
  }

  async getAll() {
    const tasks = await Task.find();
    return tasks;
  }

  async updateTask(taskId, data) {
    const updatedTask = await Task.findByIdAndUpdate(taskId, data, {
      new: true,
    });
    return updatedTask;
  }

  async deleteTask(taskId) {
    const deletedTask = await Task.findByIdAndDelete(taskId)
    return deletedTask
  }
}
