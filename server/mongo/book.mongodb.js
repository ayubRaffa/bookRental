/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

const { pipeline } = require("zod")

// const { ObjectId } = require("mongodb")

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  {
    $match: {
      _id: new ObjectId("674b5c766c23cd39b495ff2c"),
    },
  },
  {
    $lookup: {
      from: "BookCopies",
      localField: "_id",
      foreignField: "book_id",
      as: "copy",
    },
  },
  {
    $unwind: {
      path: "$copy",
    },
  },
  {
    $lookup: {
      from: "Rentals",
      localField: "copy._id",
      foreignField: "copy_id",
      as: "unavailableCopies",
      pipeline: [
        {
          $match: {
            status: { $in: ["delivering", "reading", "pending", "returning"] },
          },
        },
      ],
    },
  },
  // {
  //   $unwind: {
  //     path: "$unavailableCopies",
  //   },
  // },
  // {
  //   $match: {
  //     unavailableCopies: { $exists: false },
  //   },
  // },
])

// db.getCollection("Books").find({}).projection({})
