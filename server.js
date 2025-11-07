const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json({ extended: false }));

// Connect Database
connectDB();

const PORT = process.env.PORT || 5000;

app.use("/api/users", require("./routes/users"));
app.use("/api/contacts", require("./routes/contacts"));
app.use("/api/auth", require("./routes/auth"));

app.get("/", (req, res) => res.json({ msg: "A successfull message!" }));

app.listen(5000, () => console.log(`Server listening on port ${PORT}`));
