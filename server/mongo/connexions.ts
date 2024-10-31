import { MongoClient, type Db } from 'mongodb'
import { bookCopiesSchema, bookSchema, ContributorSchema, seriesSchema } from '../../utils/Schema'
import { z } from 'zod'
import { BookType, ContributorType, SeriesType, BookCopiesType } from '../../utils/types'
const mongo = async () => await MongoClient.connect('mongodb+srv://raffa4991:WgZMIy5U4Q6qwG3m@bookrenting.ip70j.mongodb.net/?retryWrites=true&w=majority&appName=bookRenting')

const bookRentalDb = "bookRentalDb"
export const mongoDbClient = async () => (await mongo()).db(bookRentalDb)


// type Rentals = z.infer<typeof Rentals>

export type connectReturnType = Awaited<ReturnType<typeof connect>>;


export async function connect(client: () => Promise<Db>) {
  const c = await client()
  return {
    Books: () => c.collection<BookType>("Books"),
    Contributors: () => c.collection<ContributorType>("Contributor"),
    Series: () => c.collection<SeriesType>("Series"),
    BookCopies: () => c.collection<BookCopiesType>("BookCopies"),
    Users: () => c.collection("Users"),
    SubscriptionPlans: () => c.collection("SubscriptionPlans"),
    Rentals: () => c.collection("Rentals"),
    Reservations: () => c.collection("Reservations"),
    FavoriteBooks: () => c.collection("FavoriteBooks"),
    Payments: () => c.collection("Payments"),
  }

}

