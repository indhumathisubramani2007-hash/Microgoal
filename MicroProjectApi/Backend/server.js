const Express = require("express");
const mongoose = require("mongoose");

const app = Express();
app.use(Express.json());

// MongoDB Connect
mongoose.connect("mongodb://127.0.0.1:27017/my_database")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// User Schema
const User = mongoose.model("users", {
  name: String,
  email: String,
  password: String
});

// Signup API
app.post("/signup", async (req, res) => {

  const user = new User(req.body);
  await user.save();

  res.send("User Registered Successfully");

});

// Server
app.listen(8000, () => {
  console.log("Server running on port 8000");
});