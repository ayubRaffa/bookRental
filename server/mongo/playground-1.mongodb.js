/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  {
    $match: {
      _id: new ObjectId("671ad85be9968670db3e1e2f"),
    },
  },
  {
    $lookup: {
      from: "Contributor",
      // localField: "details.primaryContributor_id",
      // foreignField: "_id",
      let: {
        ContributorId: { $toObjectId: "$details.primaryContributor_id" },
        secondaryId: { $toObjectId: "$details.primaryContributor_id" },
      },
      pipeline: [
        //searching [searchId] value equals your field [_id]
        {
          $match: {
            $and: [
              { $expr: { $in: ["$_id", "$$ContributorId"] } },
              { $expr: { $eq: ["$_id", "$$searchId"] } },
            ],
          },
        },
        { $project: { _id: 1, name: 1, profileImageUrl: 1, role: 1 } },
        // //projecting only fields you reaaly need, otherwise you will store all - huge data loads
      ],
      as: "authr",
    },
  },
])
