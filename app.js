require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const app = express();

mongoose.connect(process.env.MONGO_URI);

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 30
  },
  store: MongoStore.create({
    mongoUrl: process.env.SESSION_MONGO_URI,
    collectionName: "sessions"
  })
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user;
  res.locals.message = req.session.message || "";
  req.session.message = "";
  next();
});

app.use("/", require("./routes/moduleRouter"));
app.use("/", require("./routes/mainRouter"));

const port = 3000;
app.listen(port, () => {
  console.log(`Server: http://localhost:${port}`);
});