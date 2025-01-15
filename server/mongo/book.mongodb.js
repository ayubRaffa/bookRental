/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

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
    $project: {
      "details.subGenres": 1,
    },
  },
  {
    $lookup: {
      from: "Books",
      let: { sub: "$details.subGenres" },
      as: "similarBooks",
      pipeline: [
        {
          $match: {
            $expr: { $setIsSubset: ["$details.subGenres", "$sub"] },
          },
        },
        {
          $project: {
            "details.subGenres": 1,
          },
        },
      ],
    },
  },
])
