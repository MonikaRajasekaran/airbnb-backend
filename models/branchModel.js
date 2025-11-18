import mongoose from "mongoose";
import shortid from "shortid";

const branchSchema = new mongoose.Schema(
  {
    branchId: {
      type: String,
      unique: true,
      required: true,
      default: () => shortid.generate() // auto-generate
    },
    branchName: {
      type: String,
      required: true
    },
    address: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Branch", branchSchema);
