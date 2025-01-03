/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Users").updateOne(
  { "addresses.list.id": "6777131b89745be31c82f154" },
  {
    $pull: {
      "addresses.list": { id: "6777131b89745be31c82f154" },
    },
  }
)
