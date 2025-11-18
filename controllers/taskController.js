import taskService from "../services/taskService.js";

class TaskController {

  async create(req, res) {
    try {
      const data = await taskService.createTask(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async get(req, res) {
    try {
      const { page, limit, branchId, employeeId, role } = req.query;

      const data = await taskService.getTasks(
        Number(page),
        Number(limit),
        branchId,
        employeeId,
        role
      );

      res.json({ success: true, ...data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getRecent(req, res) {
    try {
      const { page, limit, branchId, employeeId, role } = req.query;

      const tasks = await taskService.getRecentTasks(
        Number(page),
        Number(limit),
        branchId,
        employeeId,
        role
      );

      res.json({ success: true, tasks });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getById(req, res) {
    try {
      const data = await taskService.getTaskById(req.params.taskId);
      res.json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async update(req, res) {
    try {
      const data = await taskService.updateTask(req.params.taskId, req.body);
      res.json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async updateStatus(req, res) {
    try {
      const data = await taskService.updateTaskStatus(
        req.params.taskId,
        req.body.status
      );
      res.json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async delete(req, res) {
    try {
      await taskService.deleteTask(req.params.taskId);
      res.json({ success: true, message: "Task deleted" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async search(req, res) {
    try {
      const { searchText, page, limit } = req.query;

      const tasks = await taskService.searchTask(searchText, Number(page), Number(limit));
      res.json({ success: true, tasks });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
}

export default new TaskController();
