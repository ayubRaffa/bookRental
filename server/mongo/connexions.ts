import { MongoClient, type Db } from 'mongodb'
// import { bookCopiesSchema, bookSchema, ContributorSchema, seriesSchema } from '../../schema/book'
import { z } from 'zod'
import { BOOK, CONTRIBUTOR, COPIES, SERIES, SUBSCRIPTION, USER } from '../../@types/types'

// import { userStoredDataSchema } from '../../schema/user'



const mongo = async () => await MongoClient.connect('mongodb+srv://raffa4991:WgZMIy5U4Q6qwG3m@bookrenting.ip70j.mongodb.net/?retryWrites=true&w=majority&appName=bookRenting')

const bookRentalDb = "bookRentalDb"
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
    waitingList: c.collection("waitingList")
  }

}

