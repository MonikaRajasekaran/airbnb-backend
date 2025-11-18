import employeeService from "../services/employeeService.js";

class EmployeeController {
  async create(req, res) {
    try {
      const employee = await employeeService.createEmployee(req.body);
      res.status(201).json({ success: true, employee });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getAll(req, res) {
    try {
      const { branchId } = req.query;
      const employees = await employeeService.getEmployees(branchId);
      res.json({ success: true, employees });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getById(req, res) {
    try {
      const employee = await employeeService.getEmployeeById(req.params.id);
      res.json({ success: true, employee });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async update(req, res) {
    try {
      const employee = await employeeService.updateEmployee(
        req.params.id,
        req.body
      );
      res.json({ success: true, employee });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async delete(req, res) {
    try {
      await employeeService.deleteEmployee(req.params.id);
      res.json({ success: true, message: "Employee deleted successfully" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
}

export default new EmployeeController();
