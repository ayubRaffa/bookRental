/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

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
      from: "Books",
      let: {
        subGenres: "$details.subGenres",
        contributors_id: "$details.contributors._id",
        series: "$details.bookSeries.series_id",
      },
      as: "similarBooks",
      pipeline: [
        {
          $match: {
            $expr: {
              $or: [
                {
                  $gt: [
                    {
                      $size: {
                        $setIntersection: ["$details.subGenres", "$$subGenres"],
                      },
                    },
                    3,
                  ],
                },
                {
                  $and: [
                    { $ne: ["$details.bookSeries", null] },
                    { $eq: ["$details.bookSeries.series_id", "$$series"] },
                  ],
                },

                {
                  $setIsSubset: [
                    "$details.contributors._id",
                    "$$contributors_id",
                  ],
                },
              ],
            },
            _id: { $ne: new ObjectId("674b5c766c23cd39b495ff2c") },
          },
        },
        {
          $project: {
            _id: 1,
          },
        },
      ],
    },
  },
  {
    $unwind: "$similarBooks",
  },
  {
    $replaceRoot: {
      newRoot: "$similarBooks",
    },
  },
  {
    $group: {
      _id: { id: "$_id" },
      document: {
        $first: "$$ROOT",
      },
    },
  },
  {
    $replaceRoot: {
      newRoot: "$document",
    },
  },
])
