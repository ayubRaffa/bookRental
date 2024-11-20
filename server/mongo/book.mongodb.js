/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  {
    ...(true
      ? {
          $lookup: {
            from: "BookCopies",
            localField: "_id",
            foreignField: "book_id",
            as: "copiesCondition",
            pipeline: [
              {
                $project: {
                  _id: 0,
                  condition: 1,
                },
              },
            ],
          },
        }
      : {
          $addFields: { copiesCondition: undefined },
        }),
  },
  {
    $match: {
      copiesCondition: {
        $elemMatch: { condition: { $in: ["sdfds", "like-new"] } },
      },
    },
  },
])
