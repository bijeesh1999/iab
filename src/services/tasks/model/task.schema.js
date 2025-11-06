import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "pending",
    },
    priority: {
      type: String,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    assignedId: {
      type: String,
    },
    createdBy: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Tasks", taskSchema);
