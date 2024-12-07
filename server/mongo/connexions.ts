import { MongoClient, type Db } from 'mongodb'
// import { bookCopiesSchema, bookSchema, ContributorSchema, seriesSchema } from '../../schema/book'
import { z } from 'zod'
import { book, contributor, series, copies, userStoredData } from '../../types'
// import { userStoredDataSchema } from '../../schema/user'



const mongo = async () => await MongoClient.connect('mongodb+srv://raffa4991:WgZMIy5U4Q6qwG3m@bookrenting.ip70j.mongodb.net/?retryWrites=true&w=majority&appName=bookRenting')

const bookRentalDb = "bookRentalDb"
export const mongoDbClient = async () => (await mongo()).db(bookRentalDb)


export type connectReturnType = Awaited<ReturnType<typeof connect>>;


export async function connect(client: () => Promise<Db>) {
  const c = await client()
  return {
    Books: c.collection<book>("Books"),
    Contributors: c.collection<contributor>("Contributor"),
    Series: c.collection<series>("Series"),
    BookCopies: c.collection<copies>("BookCopies"),
    Users: c.collection<userStoredData>("Users"),
    SubscriptionPlans: c.collection("SubscriptionPlans"),
    Rentals: c.collection("Rentals"),
    Reservations: c.collection("Reservations"),
    FavoriteBooks: c.collection("FavoriteBooks"),
    Payments: c.collection("Payments"),
  }

}

