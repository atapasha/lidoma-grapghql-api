const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const { graphqlHTTP } = require("express-graphql"); // تغییر اینجا 👈
const app = express();
 const schema =require('../api/schema')
 const resolver =require('../api/resolver')
module.exports = class Application {
  constructor() {
    this.serverConfig();
    this.DatabaseConfig();
    this.Routes();
  }

  serverConfig() {
    const server = http.createServer(app);

    server.listen(3000, () => {
      console.log("server run on port 3000");
    });
  }

  async DatabaseConfig() {
    try {
      await mongoose.connect(config.database.url, config.database.options);
      console.log("✅ MongoDB connected successfully");
    } catch (err) {
      console.error("❌ MongoDB connection error:", err);
    }
  }

  Routes() {
 

 
    app.use(
      "/graphql",
      graphqlHTTP({
        schema,
        resolver,
        graphiql: true,
        rootValue:resolver
      })
    );
  }
};
