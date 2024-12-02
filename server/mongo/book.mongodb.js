/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  {
    $match: { _id: new ObjectId("674b5c7e6c23cd39b495ff32") },
  },
  // {
  //   $addFields: {
  //     isCopyAvailable,
  //   },
  // },
  { $unwind: "$details.contributors" },
  {
    $lookup: {
      from: "Series",
      localField: "details.bookSeries.series_id",
      foreignField: "_id",
      as: "series",
      pipeline: [
        {
          $project: { title: 1, worksLength: { $size: "$works" } },
        },
      ],
    },
  },
  {
    $lookup: {
      from: "Contributor",
      localField: "details.contributors._id",
      foreignField: "_id",
      as: "con",
    },
  },
  // {
  //   $unwind: "$azer",
  // },
  {
    $group: {
      _id: "$_id",
      book: { $first: "$$ROOT" },
      contributors: {
        $push: {
          details: "$con",
          role: "$details.contributors.role",
        },
      },
    },
  },
  {
    $project: {
      "book.details.contributors": 0,
      "book.con": 0,
    },
  },
  // {
  //   $setWindowFields: {
  //     partitionBy: "$_id",
  //     sortBy: { _id: 1 },
  //     output: {
  //       "details.contributors": {
  //         $push: "$details.contributors",
  //         window: {
  //           documents: ["unbounded", "current"],
  //         },
  //       },
  //     },
  //   },
  // },
  // {
  //   $group: {
  //     _id: "$_id",
  //     contributors: { $push: "$details.contributors" },
  //   },
  // },
  // {
  //   $lookup: {
  //     from: "Series",
  //     localField: "details.bookSeries.series_id",
  //     foreignField: "_id",
  //     as: "series",
  //     pipeline: [
  //       {
  //         $project: { title: 1, worksLength: { $size: "$works" } },
  //       },
  //     ],
  //   },
  // },
])
