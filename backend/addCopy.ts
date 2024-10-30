import { ObjectId } from "mongodb";
import { db, mongo } from "../server/mongo/server";
import { readLine } from "../utils/backend";
import { bookRentalDb, type Book, type BookCopies } from "./addBook";


const copyColl = bookRentalDb.collection(db.bookRentalDb.BookCopiesColl)
const BookColl = bookRentalDb.collection(db.bookRentalDb.BookColl)

const title = await readLine("copy title : ")

const BookRes = await BookColl.find<Book & { _id: ObjectId }>({ "details.title": title }, {}).limit(5).toArray()

if (BookRes.length === 0) {
  throw "book not exist"
}

console.log('res', BookRes.map((e, i) => {
  return [i, e.details.title]
}))


const i = await readLine("book index : ")
const book_id = BookRes[i]._id.toString()

const CopiesRes = await copyColl.find<BookCopies>({ book_id }, {}).toArray()
console.log("🚀 ~ CopiesRes:", CopiesRes)


const copy: BookCopies = {
  _id: new ObjectId(),
  book_id: book_id,
  copy_number: CopiesRes.length + 1,
  condition: "like new",
  last_rented_on: null,
  maintenance_notes: "",
  value_level: 1,
  status: "available",
  location: "home:location1",
}

const { acknowledged } = await copyColl.insertOne(copy)
console.log("🚀 ~ acknowledged:", acknowledged)


BookColl.updateOne({ _id: new ObjectId(BookRes[i]._id) }, { $addToSet: { copies_Id: copy._id.toString() } })




