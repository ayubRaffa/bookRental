/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

const { pipeline } = require("zod")

// const { ObjectId } = require("mongodb")

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Rentals").aggregate([
  {
    $match: {
      _id: new ObjectId("67d073f1460d01bce5f5d14a"),
    },
  },
  {
    $lookup: {
      from: "Users",
      localField: "reader_id",
      foreignField: "_id",
      as: "user",
      pipeline: [
        {
          $project: {
            _id: 1,
            addresses: 1,
            email: 1,
            phoneNum: 1,
          },
        },
      ],
    },
  },
])
