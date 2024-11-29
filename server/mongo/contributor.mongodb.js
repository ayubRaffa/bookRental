/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")
// const isCopyAvailable = { $cond: [{ $eq: ["$copies_Id", []] }, false, true] }

// Search for documents in the current collection.
db.getCollection("Contributor").aggregate([
  {
    $match: {
      _id: new ObjectId("672a728ac725fa412c19bc20"),
    },
  },
  {
    $lookup: {
      from: "Contributor",
      localField: "legacyId",
      foreignField: "legacyId",
      as: "booksWritten",
    },
  },
])
