const { MongoClient } = require("mongodb");
const config = require("../config");

class MongoDB {
  static client = null;
  static async connect() {
    if (!this.client) {
      this.client = new MongoClient(config.db.uri);
      await this.client.connect();
    }
    return this.client;
  }
}
module.exports = MongoDB;