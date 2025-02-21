import { MongoClient, type Db } from 'mongodb'
// import { bookCopiesSchema, bookSchema, ContributorSchema, seriesSchema } from '../../schema/book'
import { z } from 'zod'
import { BOOK, CONTRIBUTOR, COPIES, SERIES, SUBSCRIPTION, USER } from '../../../@types/types'
import { env } from 'bun'

// import { userStoredDataSchema } from '../../schema/user'

const MONGO_DB_URI = env.MONGO_DB_URI

const mongo = async () => await MongoClient.connect(`${MONGO_DB_URI}/?retryWrites=true&w=majority&appName=bookRenting`)

const bookRentalDb = "bookRentalDb"
export const mongoDbClient = async () => (await mongo()).db(bookRentalDb)


export type connectReturnType = Awaited<ReturnType<typeof connect>>;


export async function connect(client: () => Promise<Db>) {
  const c = await client()
  return {
    Users: c.collection<USER["storedData"]>("Users"),
    SubscriptionPlans: c.collection("SubscriptionPlans"),
    subscriptions: c.collection<SUBSCRIPTION["storedData"]>("subscriptions"),
    logs: c.collection("logs"),
  }

}

