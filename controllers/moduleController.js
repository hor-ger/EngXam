const Module = require("../models/Module");
const Progress = require("../models/Progress");
const {
  evaluateRoleplayTurn,
  evaluateRoleplayFinal,
  evaluateWriting
} = require("../services/aiEvaluator");

exports.index = async (req, res) => {
  const modules = await Module.find().sort({ order: 1 }).lean();
  const progresses = await Progress.find({ userId: req.session.user.id }).lean();
  const map = new Map(progresses.map(p => [String(p.moduleId), p]));
  res.render("modules/index", { modules, progressMap: map });
};

exports.showStep = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  if (!mod) return res.status(404).send("Module not found");

  let prog = await Progress.findOne({ userId: req.session.user.id, moduleId: mod._id });
  if (!prog) prog = await Progress.create({ userId: req.session.user.id, moduleId: mod._id });

  const allowed = ["vocab", "grammar", "reading", "roleplay", "writing", "summary"];
  const step = allowed.includes(req.query.step) ? req.query.step : "vocab";

  if (step === "roleplay" && prog.roleplayMessages.length === 0 && mod.roleplay?.starterPrompt) {
    prog.roleplayMessages.push({ role: "assistant", content: mod.roleplay.starterPrompt });
    await prog.save();
  }

  const viewName = step === "summary" ? "modules/summary" : `modules/step-${step}`;
  res.render(viewName, { mod, prog });
};

exports.submitVocab = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  const answers = req.body.matches || [];
  let correct = 0;
  mod.vocabPairs.forEach((p, i) => { if (answers[i] === p.match) correct++; });
  const score = mod.vocabPairs.length ? Math.round((correct / mod.vocabPairs.length) * 100) : 100;
  await Progress.updateOne({ userId: req.session.user.id, moduleId: mod._id }, { $set: { vocabScore: score } });
  res.redirect(`/modules/${mod._id}?step=grammar`);
};

exports.submitGrammar = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  const answers = req.body.answers || [];
  const questions = mod.grammar?.questions || [];
  let correct = 0;
  questions.forEach((q, i) => { if (Number(answers[i]) === q.answerIndex) correct++; });
  const score = questions.length ? Math.round((correct / questions.length) * 100) : 100;
  await Progress.updateOne({ userId: req.session.user.id, moduleId: mod._id }, { $set: { grammarScore: score } });
  res.redirect(`/modules/${mod._id}?step=reading`);
};

exports.submitReading = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  const answers = req.body.answers || [];
  let correct = 0;
  mod.reading.questions.forEach((q, i) => { if (Number(answers[i]) === q.answerIndex) correct++; });
  const score = mod.reading.questions.length ? Math.round((correct / mod.reading.questions.length) * 100) : 100;
  await Progress.updateOne({ userId: req.session.user.id, moduleId: mod._id }, { $set: { readingScore: score } });
  res.redirect(`/modules/${mod._id}?step=roleplay`);
};

exports.submitRoleplayTurn = async (req, res) => {
  try {
    const mod = await Module.findById(req.params.id).lean();
    if (!mod) return res.status(404).json({ error: "Module not found" });

    let prog = await Progress.findOne({ userId: req.session.user.id, moduleId: mod._id });
    if (!prog) prog = await Progress.create({ userId: req.session.user.id, moduleId: mod._id });

    const userMessage = (req.body?.message || "").trim();
    if (!userMessage) return res.status(400).json({ error: "Empty message" });

    const evalRes = await evaluateRoleplayTurn({
      scenario: mod.roleplay?.scenario || "",
      rubricHint: mod.roleplay?.rubricHint || "",
      targetTurns: mod.roleplay?.targetTurns || 3,
      history: prog.roleplayMessages || [],
      userMessage
    });

    prog.roleplayMessages.push(
      { role: "user", content: userMessage },
      { role: "assistant", content: evalRes.reply }
    );
    prog.roleplayScore = evalRes.turnScore;
    if (evalRes.resolved) prog.roleplayResolved = true;
    await prog.save();

    res.json({
      reply: evalRes.reply,
      score: prog.roleplayScore,
      resolved: prog.roleplayResolved,
      done: prog.roleplayResolved
    });
  } catch (err) {
    console.error("submitRoleplayTurn error:", err);
    res.status(500).json({ error: "Roleplay evaluation failed" });
  }
};

exports.resetRoleplay = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  if (!mod) return res.status(404).send("Module not found");

  const initialMessages = mod.roleplay?.starterPrompt
    ? [{ role: "assistant", content: mod.roleplay.starterPrompt }]
    : [];

  await Progress.updateOne(
    { userId: req.session.user.id, moduleId: mod._id },
    {
      $set: {
        roleplayMessages: initialMessages,
        roleplayScore: 0,
        roleplayResolved: false
      }
    },
    { upsert: true }
  );

  res.redirect(`/modules/${mod._id}?step=roleplay`);
};

exports.finishRoleplay = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  let prog = await Progress.findOne({ userId: req.session.user.id, moduleId: mod._id });
  if (!prog) prog = await Progress.create({ userId: req.session.user.id, moduleId: mod._id });

  const finalEval = await evaluateRoleplayFinal({
    scenario: mod.roleplay?.scenario || "",
    rubricHint: mod.roleplay?.rubricHint || "",
    history: prog.roleplayMessages || [],
    alreadyResolved: prog.roleplayResolved
  });

  prog.roleplayScore = finalEval.score;
  prog.roleplayResolved = finalEval.resolved;
  await prog.save();

  res.redirect(`/modules/${mod._id}?step=writing`);
};

exports.submitWriting = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  const text = req.body.text || "";
  const evalRes = await evaluateWriting({ prompt: mod.writing.prompt, text, minWords: mod.writing.minWords });
  await Progress.updateOne(
    { userId: req.session.user.id, moduleId: mod._id },
    { $set: { writingScore: evalRes.score, writingSubmission: { text, feedback: evalRes.summary, errors: evalRes.errors } } }
  );
  res.redirect(`/modules/${mod._id}?step=summary`);
};

exports.finishModule = async (req, res) => {
  const mod = await Module.findById(req.params.id).lean();
  const prog = await Progress.findOne({ userId: req.session.user.id, moduleId: mod._id });
  const total = Math.round(
    prog.vocabScore * 0.15 +
    prog.grammarScore * 0.15 +
    prog.readingScore * 0.20 +
    prog.roleplayScore * 0.25 +
    prog.writingScore * 0.25
  );
  prog.totalScore = total;
  prog.passed = total >= mod.passScore;
  prog.attempts += 1;
  await prog.save();
  res.redirect("/modules");
};