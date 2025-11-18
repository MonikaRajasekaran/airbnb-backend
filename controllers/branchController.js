import branchService from "../services/branchService.js";

class BranchController {
  async create(req, res) {
    try {
      const branch = await branchService.createBranch(req.body);
      res.status(201).json({ success: true, branch });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getAll(req, res) {
    try {
      const branches = await branchService.getBranches();
      res.json({ success: true, branches });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getById(req, res) {
    try {
      const branch = await branchService.getBranchById(req.params.id);
      res.json({ success: true, branch });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async update(req, res) {
    try {
      const branch = await branchService.updateBranch(req.params.id, req.body);
      res.json({ success: true, branch });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async delete(req, res) {
    try {
      await branchService.deleteBranch(req.params.id);
      res.json({ success: true, message: "Branch deleted successfully" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
}

export default new BranchController();
