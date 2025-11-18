import mongoose from "mongoose";
import shortid from "shortid";

const employeeSchema = new mongoose.Schema(
  {
 employeeId:{
         type: String,
     default: () => shortid.generate(),
          required: true,
      },
          fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    branchId: { type: String },  // Link to branch
    role: {
      type: String,
      enum: ["ADMIN", "STAFF"],
      default: "STAFF"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
