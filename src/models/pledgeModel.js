import mongoose from "mongoose";

const pledgeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Pledge = mongoose.models.pledges || mongoose.model("pledges", pledgeSchema);

export default Pledge;