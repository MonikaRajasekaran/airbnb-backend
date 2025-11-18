import Employee from "../models/employeeModel.js";

class EmployeeService {
  async createEmployee(data) {
    return await Employee.create(data);
  }

  async getEmployees(branchId) {
    const filter = branchId ? { branchId } : {};
    return await Employee.find(filter).sort({ createdAt: -1 });
  }

  async getEmployeeById(id) {
    return await Employee.findById(id);
  }

  async updateEmployee(id, data) {
    return await Employee.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteEmployee(id) {
    return await Employee.findByIdAndDelete(id);
  }
}

export default new EmployeeService();
