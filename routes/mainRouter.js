const router = require("express").Router();
const authController = require("../controllers/authController");

function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) return next();
  res.redirect("/login");
}

router.get("/", (req, res) => {
  if (req.session && req.session.user) return res.redirect("/user");
  res.redirect("/login");
});

router.get("/login", authController.showLogin);
router.post("/login", authController.login);
router.get("/register", authController.showRegister);
router.post("/register", authController.register);
router.get("/logout", authController.logout);

router.get("/user", isLoggedIn, (req, res) => {
  res.render("user");
});

module.exports = router;