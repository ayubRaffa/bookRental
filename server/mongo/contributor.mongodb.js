/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")
const isCopyAvailable = { $cond: [{ $eq: ["$copies_Id", []] }, false, true] }

// Search for documents in the current collection.
db.getCollection("Series").aggregate([
  {
    $match: {
      _id: new ObjectId("67322a0c75eab970a2409587"),
    },
  },
  {
    $lookup: {
      from: "Books",
      localField: "_id",
      foreignField: "details.bookSeries.series_id",
      as: "books",
      pipeline: [
        {
          $project: {
            details: {
              title: 1,
              imageUrl: 1,
              inLanguage: 1,
              publicationTime: 1,
              isCopyAvailable,
              "bookSeries.position": 1,
            },
          },
        },
      ],
    },
  },
])
