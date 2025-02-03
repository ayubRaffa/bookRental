/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// const { ObjectId } = require("mongodb")

// The current database to use.
use("bookRentalDb")

// Search for documents in the current collection.
// db.getCollection("Users").aggregate([
//   {
//     $match: {
//       _id: new ObjectId("67645ab36e08867f6e9470b3"),
//     },
//   },
//   {
//     $lookup: {
//       from: "Rentals",
//       localField: "_id",
//       foreignField: "reader_id",
//       as: "rentals",
//       pipeline: [
//         {
//           $project: {
//             status: 1,
//             bookInfo: 1,
//             copy_id: 1,
//             subscription_period: 1,
//             swapWith_id: 1,
//           },
//         },
//       ],
//     },
//   },
//   {
//     $unwind: {
//       path: "$rentals",
//       includeArrayIndex: "string",
//       preserveNullAndEmptyArrays: true,
//     },
//   },
//   {
//     $replaceRoot: {
//       newRoot: "$rentals",
//     },
//   },
//   // {
//   //   $group: {
//   //     _id: { id: "$_id" },
//   //     document: {
//   //       $first: "$$ROOT",
//   //     },
//   //   },
//   // },
//   // {
//   //   $replaceRoot: {
//   //     newRoot: "$document",
//   //   },
//   // },
// ])

// db.getCollection("Books").find({}).projection({})
