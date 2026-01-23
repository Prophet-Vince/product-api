const express = require("express");
const { getAndSaveTodo } = require("../controllers/todoController");

const router = express.Router();

router.get("/external-todo", getAndSaveTodo);

module.exports = router;
