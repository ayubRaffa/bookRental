/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  { $match: { $text: { $search: "هكذا " } } },
  { $addFields: { searchType: "books" } },
  {
    $project: {
      "details.title": 1,
      score: { $meta: "textScore" },
      searchType: 1,
    },
  },
  {
    $unionWith: {
      coll: "Contributor",
      pipeline: [
        { $match: { $text: { $search: "جمانة" } } },
        { $addFields: { searchType: "Contributor" } },
        {
          $project: {
            name: 1,
            score: { $meta: "textScore" },
            searchType: 1,
          },
        },
      ],
    },
  },
  {
    $unionWith: {
      coll: "Series",
      pipeline: [
        { $match: { $text: { $search: "مملكة" } } },
        { $addFields: { searchType: "Series" } },
        {
          $addFields: {
            score: { $meta: "textScore" },
          },
        },
        {
          $project: {
            works: { $size: "$works" },
          },
        },
      ],
    },
  },
  { $sort: { score: { $meta: "textScore" } } },
  { $skip: 0 },
  { $limit: 10 },
  // { $project: { score: 0 } },
])
