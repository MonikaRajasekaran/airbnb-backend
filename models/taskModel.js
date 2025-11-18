import mongoose from "mongoose";
import shortid from "shortid";

const taskSchema = new mongoose.Schema(
  {
     taskId:{
         type: String,
     default: () => shortid.generate(),
          required: true,
      },
    title: { type: String, required: true },
    description: { type: String },
    branchId: { type: String },
    status: {
      type: String,
      enum: ["ASSIGNED", "INACTIVE", "PROCESSED", "COMPLETED"],
      default: "ASSIGNED",
    },
    employee: {
      employeeId: { type: String },
      employeeName: { type: String },
    },
    createdBy: {
      type: String,
    }
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
