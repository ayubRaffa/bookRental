import { MongoClient, ObjectId } from 'mongodb'

export const mongo = await MongoClient.connect('mongodb+srv://raffa4991:WgZMIy5U4Q6qwG3m@bookrenting.ip70j.mongodb.net/?retryWrites=true&w=majority&appName=bookRenting')

export const db = {
  bookRentalDb: {
    name: "bookRentalDb",
    BookColl: "Books",
    ContributorColl: "Contributor",
    SeriesColl: "Series",
    BookCopiesColl: "BookCopies",
    UsersColl: "Users",
    SubscriptionPlansColl: "SubscriptionPlans",
    RentalsColl: "Rentals",
    ReservationsColl: "Reservations",
    FavoriteBooksColl: "FavoriteBooks",
    PaymentsColl: "Payments"
  }
}