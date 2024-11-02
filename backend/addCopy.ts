import { ObjectId } from "mongodb";
import { connect, mongoDbClient } from "../server/mongo/connexions";
import { readLine } from "../server/utils/backend";
import type { bookCopiesSchema, bookSchema } from "../server/utils/Schema";
import type { z } from "zod";

const c = await connect(mongoDbClient)
const BookColl = c.Books
const copyColl = c.BookCopies

type copy = z.infer<typeof bookCopiesSchema>
type book = z.infer<typeof bookSchema>

const title = await readLine("copy title : ")

const BookRes = await BookColl.find<book & { _id: ObjectId }>({ "details.title": title }, {}).limit(5).toArray()

if (BookRes.length === 0) {
  throw "book not exist"
}

console.log('res', BookRes.map((e, i) => {
  return [i, e.details.title]
}))


const i = await readLine("book index : ")
const book_id = BookRes[i]._id.toString()

const CopiesRes = await copyColl.find<copy>({ book_id }, {}).toArray()
console.log("🚀 ~ CopiesRes:", CopiesRes)


const copy: copy & { _id: ObjectId } = {
  _id: new ObjectId(),
  book_id: book_id,
  copy_number: CopiesRes.length + 1,
  condition: "like-new",
  last_rented_on: null,
  maintenance_notes: "",
  value_level: 1,
  status: "available",
  location: "home:location1",
}

const { acknowledged } = await copyColl.insertOne(copy)
console.log("🚀 ~ acknowledged:", acknowledged)


BookColl.updateOne({ _id: new ObjectId(BookRes[i]._id) }, { $addToSet: { copies_Id: copy._id.toString() } })




