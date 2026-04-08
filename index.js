const express = require("express");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./graphql/typeDefs");
const resolvers = require("./graphql/resolvers");
const context = require("./graphql/auth");
require("./config/dbconnect");

const { MyDataSource } = require("./graphql/dataSources");

const app = express();

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context,
  dataSources: () => ({
    myApi: new MyDataSource()
  })
});

async function start() {
  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
  });
}

start();