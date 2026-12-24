const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  prompt: String,
  options: [String],
  answerIndex: Number
}, { _id: false });

const vocabPairSchema = new mongoose.Schema({
  term: String,
  match: String
}, { _id: false });

const grammarQuestionSchema = new mongoose.Schema({
  sentence: String,
  options: [String],
  answerIndex: Number,
  ruleHint: String
}, { _id: false });

const moduleSchema = new mongoose.Schema({
  order: { type: Number, unique: true, required: true },
  title: { type: String, required: true },
  level: { type: String, default: "B2" },
  passScore: { type: Number, default: 70 },
  vocabPairs: [vocabPairSchema],
  grammar: {
    topic: String,
    questions: [grammarQuestionSchema]
  },
  reading: {
    passage: String,
    questions: [questionSchema]
  },
  roleplay: {
    scenario: String,
    starterPrompt: String,
    targetTurns: { type: Number, default: 3 },
    rubricHint: String
  },
  writing: {
    prompt: String,
    minWords: { type: Number, default: 80 },
    rubricHint: String
  }
});

module.exports = mongoose.model("Module", moduleSchema);