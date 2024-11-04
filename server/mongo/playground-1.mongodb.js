/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  {
    $match: {
      _id: new ObjectId("672941ee2a2566b595c9c9a3"),
    },
  },
  {
    $lookup: {
      from: "Contributor",
      localField: "details.primaryContributor_id",
      foreignField: "_id",
      as: "authrssdfsdsdf",
    },
  },
  {
    $lookup: {
      from: "Contributor",
      localField: "details.secondaryContributors_ids",
      foreignField: "_id",
      as: "authr",
    },
  },
])
