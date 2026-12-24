const bcrypt = require("bcryptjs");
const User = require("../models/User");

exports.showLogin = (req, res) => {
  if (req.session && req.session.user) return res.redirect("/user");
  res.render("login");
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) {
    req.session.message = "Hibás felhasználónév vagy jelszó.";
    return res.redirect("/login");
  }
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    req.session.message = "Hibás felhasználónév vagy jelszó.";
    return res.redirect("/login");
  }
  req.session.user = { id: user._id, username: user.username, role: user.role };
  res.redirect("/user");
};

exports.showRegister = (req, res) => {
  if (req.session && req.session.user) return res.redirect("/user");
  res.render("register");
};

exports.register = async (req, res) => {
  const { username, password } = req.body;
  const existing = await User.findOne({ username });
  if (existing) {
    req.session.message = "Ez a felhasználónév már foglalt.";
    return res.redirect("/register");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    username,
    password: hashedPassword,
    role: "user"
  });
  req.session.user = { id: user._id, username: user.username, role: user.role };
  res.redirect("/user");
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
};