const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const postRoutes = require("./routes/post.routes");

const app = express();
//demo change
app.use(cors());
app.use(express.json());
// PR demo change
mongoose.connect("mongodb://127.0.0.1:27017/blogify")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api", postRoutes);

app.get("/", (req, res) => {
  res.send("Server Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});