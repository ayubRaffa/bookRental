/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
db.getCollection("Series").aggregate([
  // {
  //   $match: {
  //     _id: new ObjectId("672a728ac725fa412c19bc20"),
  //   },
  // },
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
            },
          },
        },
      ],
    },
  },
])
