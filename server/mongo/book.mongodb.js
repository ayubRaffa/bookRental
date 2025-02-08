/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// const { ObjectId } = require("mongodb")

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Users").aggregate([
  {
    $match: {
      _id: new ObjectId("67645ab36e08867f6e9470b3"),
    },
  },

  { $count: "Total" },
])

// db.getCollection("Books").find({}).projection({})
