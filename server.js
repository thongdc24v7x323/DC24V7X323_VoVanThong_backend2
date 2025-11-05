const app = require("./app");
const config = require("./app/config");
const MongoDB = require("./app/utils/mongodb.util");

async function start() {
  await MongoDB.connect();
  app.listen(config.app.port, ()=>console.log("Server running on port " + config.app.port));
}
start();