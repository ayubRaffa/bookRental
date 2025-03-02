import { MongoClient, type Db } from 'mongodb'
// import { bookCopiesSchema, bookSchema, ContributorSchema, seriesSchema } from '../../schema/book'
import { z } from 'zod'
import { BOOK, CONTRIBUTOR, COPIES, SERIES, SUBSCRIPTION, USER } from '../../@types/types'
import { env } from 'bun'

// import { userStoredDataSchema } from '../../schema/user'

const MONGO_DB_URI = env.MONGO_DB_URI
const bookRentalDb = "bookRentalDb"

const mongo = async () => await MongoClient.connect(`${MONGO_DB_URI}/?retryWrites=true&w=majority&appName=bookRenting`)

export const mongoDbClient = async () => (await mongo()).db(bookRentalDb)


export type connectReturnType = Awaited<ReturnType<typeof connect>>;


export async function connect(client: () => Promise<Db>) {
  const c = await client()
  return {
    Books: c.collection<BOOK["storedData"]>("Books"),
    Contributors: c.collection<CONTRIBUTOR["storedData"]>("Contributor"),
    Series: c.collection<SERIES["storedData"]>("Series"),
    BookCopies: c.collection<COPIES["storedData"]>("BookCopies"),
    Users: c.collection<USER["storedData"]>("Users"),
    SubscriptionPlans: c.collection("SubscriptionPlans"),
    Rentals: c.collection("Rentals"),
    Reservations: c.collection("Reservations"),
    FavoriteBooks: c.collection("FavoriteBooks"),
    subscriptions: c.collection<SUBSCRIPTION["storedData"]>("subscriptions"),
    genres: c.collection("genres"),
    waitingList: c.collection("waitingList"),
    logs: c.collection("logs"),

  }

}

