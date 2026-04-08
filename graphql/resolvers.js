const User = require("../models/user");
const Todo = require("../models/todo");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "mysecretkey";

const resolvers = {
  Query: {
    getAllUsers: () => User.find(),

    getUserById: (_, { id }) => User.findById(id),

    getAllTodos: (_, __, { dataSources }) => dataSources.myApi.getAllTodos(),

    getTodoById: (_, { id }, { dataSources }) =>
      dataSources.myApi.getTodoById(id),

    getTodosByUser: (_, { userId }, { dataSources }) =>
      dataSources.myApi.getTodosByUser(userId)
  },

  Mutation: {
    register: async (_, { name, email, password }) => {
      const hashed = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hashed });

      return jwt.sign({ id: user._id }, SECRET);
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error("User not found");

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error("Wrong password");

      return jwt.sign({ id: user._id }, SECRET);
    },

    addUser: async (_, { name, email, password }) => {
      const hashed = await bcrypt.hash(password, 10);
      return User.create({ name, email, password: hashed });
    },

    updateUser: async (_, { id, name }) => {
      return User.findByIdAndUpdate(id, { name }, { new: true });
    },

    deleteUser: async (_, { id }) => {
      await User.findByIdAndDelete(id);
      return "User deleted successfully";
    },

    addTodo: async (_, { title }, { user }) => {
      if (!user) throw new Error("Unauthorized");

      return Todo.create({
        title,
        completed: false,
        user: user.id
      });
    },

    updateTodo: async (_, { id, title, completed }) => {
      return Todo.findByIdAndUpdate(
        id,
        { title, completed },
        { new: true }
      );
    },

    deleteTodo: async (_, { id }) => {
      await Todo.findByIdAndDelete(id);
      return "Todo deleted successfully";
    }
  },

  User: {
    todos: (parent) => Todo.find({ user: parent.id })
  }
};

module.exports = resolvers;