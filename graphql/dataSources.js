const User = require("../models/user");
const Todo = require("../models/todo");

class MyDataSource {
    constructor() {
    }
    async getAllTodos() {
        return await Todo.find().populate("user");
    }

    async getTodoById(id) {
        return await Todo.findById(id).populate("user");
    }

    async getTodosByUser(userId) {
        return await Todo.find({ user: userId }).populate("user");
    }
}

module.exports = { MyDataSource };
