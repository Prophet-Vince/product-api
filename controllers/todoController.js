const axios = require("axios");
const Todo = require("../models/Todo");

exports.getAndSaveTodo = async (req, res) => {
    const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos/1"
    );

    const todo = await Todo.create(response.data);

    res.json(todo);
};
