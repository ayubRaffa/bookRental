/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")
const isCopyAvailable = { $cond: [{ $eq: ["$copies_Id", []] }, false, true] }

// Search for documents in the current collection.
db.getCollection("Contributor").aggregate([
  {
    $match: {
      _id: new ObjectId("674b5c766c23cd39b495ff2e"),
    },
  },
  {
    $lookup: {
      from: "Books",
      // localField: "_id",
      // foreignField: "details.secondaryContributors",
      // let: { value: "$_id", },
      pipeline: [
        {
          $match: {
            "details.contributors": {
              $elemMatch: { _id: new ObjectId("674b5c766c23cd39b495ff2e") },
            },
          },
        },
        // {
        //   $project: projects.BookArticle,
        // },
      ],
      as: "booksContributed",
    },
  },
])
