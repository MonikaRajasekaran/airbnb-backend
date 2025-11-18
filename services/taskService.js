import Task from "../models/taskModel.js";

class TaskService {
  async createTask(data) {
    return await Task.create(data);
  }

  async getTasks(page, limit, branchId, employeeId, role) {
    const skip = (page - 1) * limit;

    let filters = {};

    if (branchId) filters.branchId = branchId;

    if (role === "STAFF" && employeeId && employeeId !== "undefined") {
      filters["employee.employeeId"] = employeeId;
    }

    const tasks = await Task.find(filters)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Task.countDocuments(filters);

    return { tasks, total };
  }

  async getRecentTasks(page, limit, branchId, employeeId, role) {
    const skip = (page - 1) * limit;
    let filters = {};

    if (branchId) filters.branchId = branchId;

    if (role === "STAFF" && employeeId) {
      filters["employee.employeeId"] = employeeId;
    }

    return await Task.find(filters)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
  }

  async getTaskById(id) {
    return await Task.findById(id);
  }

  async updateTask(id, data) {
    return await Task.findByIdAndUpdate(id, data, { new: true });
  }

  async updateTaskStatus(id, status) {
    return await Task.findByIdAndUpdate(id, { status }, { new: true });
  }

  async deleteTask(id) {
    return await Task.findByIdAndDelete(id);
  }

  async searchTask(text, page, limit) {
    const skip = (page - 1) * limit;

    const tasks = await Task.find({
      title: { $regex: text, $options: "i" },
    })
      .skip(skip)
      .limit(limit);

    return tasks;
  }
}

export default new TaskService();
