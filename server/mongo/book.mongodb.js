/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Books").aggregate([
  {
    $match: {
      $or: [
        { $text: { $search: "عزازيل" } },
        { primaryGenres: { $in: ["Fiction"] } },
      ],
    },
  },
])
