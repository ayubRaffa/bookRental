import { MongoClient, ObjectId, type Db } from 'mongodb'
import { bookCopiesSchema, bookSchema, ContributorSchema, seriesSchema } from '../../utils/Schema'
import { z } from 'zod'

export const mongo = async () => await MongoClient.connect('mongodb+srv://raffa4991:WgZMIy5U4Q6qwG3m@bookrenting.ip70j.mongodb.net/?retryWrites=true&w=majority&appName=bookRenting')

const bookRentalDb = "bookRentalDb"
export const mongoDbClient = async () => (await mongo()).db(bookRentalDb)

type Book = z.infer<typeof bookSchema>
type Contributor = z.infer<typeof ContributorSchema>
type Series = z.infer<typeof seriesSchema>
type BookCopies = z.infer<typeof bookCopiesSchema>
// type Rentals = z.infer<typeof Rentals>

export type connectReturnType = ReturnType<typeof connect>;
export function connect(client: Db) {
  return {
    Books: () => client.collection<Book>("Books"),
    Contributors: () => client.collection<Contributor>("Contributor"),
    Series: () => client.collection<Series>("Series"),
    BookCopies: () => client.collection<BookCopies>("BookCopies"),
    Users: () => client.collection("Users"),
    SubscriptionPlans: () => client.collection("SubscriptionPlans"),
    Rentals: () => client.collection("Rentals"),
    Reservations: () => client.collection("Reservations"),
    FavoriteBooks: () => client.collection("FavoriteBooks"),
    Payments: () => client.collection("Payments"),
  }

}

