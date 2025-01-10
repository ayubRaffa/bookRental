import { ObjectId } from "mongodb";
import { connect, mongoDbClient } from "../server/mongo/connexions";
import { readLine } from "../utils/utils";
import type { CopiesSchema, bookSchema } from "../schema/dataStored";
import type { z } from "zod";

const c = await connect(mongoDbClient)
const BookColl = c.Books
const copyColl = c.BookCopies

type copy = z.infer<typeof CopiesSchema>
type book = z.infer<typeof bookSchema>

const title = await readLine("copy title : ")

const BookRes = await BookColl.find<book>({ "details.title": title }, {}).limit(5).toArray()

if (BookRes.length === 0) {
  throw "book not exist"
}

console.log('res', BookRes.map((e, i) => {
  return [i, e.details.title]
}))


const i = await readLine("book index : ")
const book_id = BookRes[i]._id

const CopiesRes = await copyColl.find<copy>({ book_id }, {}).toArray()
console.log("🚀 ~ CopiesRes:", CopiesRes)

// const conditionindex = await readLine("conditionindex : ")

const copy: copy & { _id: ObjectId } = {
  _id: new ObjectId(),
  book_id: book_id,
  imgs: [],
  copy_number: CopiesRes.length + 1,
  condition: "like-new",
  last_rented_on: null,
  maintenance_notes: [],
  book_Value_level: 1,
  status: "available",
  location: "home:location_1",
}

const { acknowledged } = await copyColl.insertOne(copy)
console.log("🚀 ~ acknowledged:", acknowledged)


// BookColl.updateOne({ _id: new ObjectId(BookRes[i]._id) }, { $addToSet: { copies_Id: copy._id.toString() } })




