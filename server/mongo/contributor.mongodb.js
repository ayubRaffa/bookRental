/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

const { ObjectId } = require("mongodb")

// The current database to use.
use("bookRentalDb")
// Search for documents in the current collection.
db.getCollection("azer").updateOne(
  { _id: new ObjectId("6771b5e92b460b6dcdae7120") },
  { $set: { id: "tttkkkk", name: undefined, email: "rrr" } }
)
