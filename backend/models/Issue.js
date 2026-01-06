import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  issuedAt: { type: Date, default: Date.now },
  returnedAt: { type: Date }
});

export default mongoose.model("Issue", issueSchema);

