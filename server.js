const express = require("express");
const bcrypt = require("bcrypt");
const session = require("express-session");
const rateLimit = require("express-rate-limit");

const app = express();

app.use(express.json());
app.use(express.static("public"));

// Rate Limit (حماية من brute force)
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 5
});
app.use("/login", limiter);

// Session
app.use(session({
  secret: "supersecretkey",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

// User (مثال)
const user = {
  username: "admin",
  password: bcrypt.hashSync("Admin123", 10)
};

// Login API
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.send("Missing data");
  }

  if (username === user.username &&
      await bcrypt.compare(password, user.password)) {

    req.session.user = username;
    res.send("success");
  } else {
    res.send("fail");
  }
});

// Check Auth
app.get("/check", (req, res) => {
  if (req.session.user) {
    res.send("ok");
  } else {
    res.send("no");
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.send("logout");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));