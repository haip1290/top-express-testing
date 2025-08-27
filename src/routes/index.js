const { Router } = require("express");

const indexRouter = Router();

const arr = [];

indexRouter.get("/", (req, res) => {
  res.json({ name: "frodo" });
});

indexRouter.get("/test", (req, res) => res.json({ arr }));
indexRouter.post("/test", (req, res) => {
  arr.push(req.body.item);
  return res.json({ arr });
});

module.exports = indexRouter;
