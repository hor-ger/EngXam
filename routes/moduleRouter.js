const router = require("express").Router();
const ctrl = require("../controllers/moduleController");

function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) return next();
  res.redirect("/login");
}

router.get("/modules", isLoggedIn, ctrl.index);
router.get("/modules/:id", isLoggedIn, ctrl.showStep);
router.post("/modules/:id/vocab", isLoggedIn, ctrl.submitVocab);
router.post("/modules/:id/grammar", isLoggedIn, ctrl.submitGrammar);
router.post("/modules/:id/reading", isLoggedIn, ctrl.submitReading);
router.post("/modules/:id/roleplay", isLoggedIn, ctrl.submitRoleplayTurn);
router.post("/modules/:id/roleplay/reset", isLoggedIn, ctrl.resetRoleplay);
router.post("/modules/:id/roleplay/finish", isLoggedIn, ctrl.finishRoleplay);
router.post("/modules/:id/writing", isLoggedIn, ctrl.submitWriting);
router.post("/modules/:id/finish", isLoggedIn, ctrl.finishModule);

module.exports = router;