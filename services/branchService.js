import Branch from "../models/branchModel.js";

class BranchService {
  async createBranch(data) {
    return await Branch.create(data);
  }

  async getBranches() {
    return await Branch.find().sort({ createdAt: -1 });
  }

  async getBranchById(id) {
    return await Branch.findById(id);
  }

  async updateBranch(id, data) {
    return await Branch.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteBranch(id) {
    return await Branch.findByIdAndDelete(id);
  }
}

export default new BranchService();
