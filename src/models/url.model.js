import mongoose from "mongoose";
const urlSchema = new mongoose.Schema({
  shortId: {
    type: String,
    required: [true, "shortId is required"],
    unique: true,
  },
  redirectUrl: {
    type: String,
    required: [true, "redirectUrl is required"],
  },
  visitHistory: [
    {
      timestamp: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});
const urlModel = mongoose.model("url", urlSchema);
export default urlModel;
