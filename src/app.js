require("dotenv").config;
const express = require("express");
const indexRouter = require("./routes/index.js");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/", indexRouter);

app.use((error, req, res, next) => {
  console.error("Something is wrong ", error);
  res.status(500).json({ message: "Error", errors: [error.message] });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
