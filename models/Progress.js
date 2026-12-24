const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ["user", "assistant"] },
  content: String
}, { _id: false });

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  moduleId: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
  vocabScore: { type: Number, default: 0 },
  grammarScore: { type: Number, default: 0 },
  readingScore: { type: Number, default: 0 },
  roleplayScore: { type: Number, default: 0 },
  roleplayResolved: { type: Boolean, default: false },
  writingScore: { type: Number, default: 0 },
  totalScore: { type: Number, default: 0 },
  passed: { type: Boolean, default: false },
  attempts: { type: Number, default: 0 },
  roleplayMessages: [messageSchema],
  writingSubmission: {
    text: { type: String, default: "" },
    feedback: { type: String, default: "" },
    errors: [String]
  }
}, { timestamps: true });

progressSchema.index({ userId: 1, moduleId: 1 }, { unique: true });

module.exports = mongoose.model("Progress", progressSchema);