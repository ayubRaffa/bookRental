import axios from "axios";
import { ObjectId } from 'mongodb'
import { db, mongo } from "../utils/server";
import { later, readLine } from "../utils/backend";
import { bookCopiesSchema, bookSchema, bookSeriesSchema, primaryContributorSchema, seriesSchema } from "./Schema";

export const bookRentalDb = mongo.db(db.bookRentalDb.name)
const BookColl = bookRentalDb.collection(db.bookRentalDb.BookColl)
const SeriesColl = bookRentalDb.collection(db.bookRentalDb.SeriesColl)
const ContributorColl = bookRentalDb.collection(db.bookRentalDb.ContributorColl)

// const games = await BookColl.find({ 'igdb.id': null, 'rawg.rating': { $gt: 0 } }).sort({ "rawg.rating": 1, "uploadDate": 1 }).skip(0).limit(20).toArray()



async function topArabBooks(webUrl: string) {

  return axios(webUrl).then(e => {

    let data = (e.data.replaceAll(/\n/g, ""))
    // console.log("🚀 ~ data:", data)

    // const d = JSON.parse(data.match(/{"props":{.*?<\/script/)[0].slice(0, -8))

    const ids = data.match(/<table.*?<\/table/)[0].match(/<tr.*?<\/tr/g).map((ee: any) => {
      // console.log('ee', ee)
      return ee.match(/\/book\/show\/[0-9]*/)[0].match(/[0-9]+/)[0]
    })

    return ids

  }).catch(er => { console.log('er', er); return null })
}
async function BookData(webUrl: string) {

  return axios(webUrl).then(async e => {

    let data = (e.data.replaceAll(/\n/g, "")) // decodeHtmlNumeric

    const d = JSON.parse(data.match(/{"props":{.*?<\/script/)[0].slice(0, -8))
    const apolloState = d.props.pageProps.apolloState
    const LegacyId = d.props.pageProps.params.book_id

    const res = await BookColl.findOne({ LegacyId })
    if (res?._id) throw `book already exist _id: ${res._id}`

    const newBook_id = new ObjectId()


    const book_id = apolloState.ROOT_QUERY[`getBookByLegacyId({\"legacyId\":\"${LegacyId}\"})`].__ref

    const bookRawData = apolloState[book_id]

    const {
      title, titleComplete, description, imageUrl, bookGenres,
      work: { __ref: workId },
      details: { format, numPages, publicationTime, publisher, isbn, isbn13, language },
      primaryContributorEdge: { role, node: { __ref } }
    } = bookRawData



    const { originalTitle,
      publicationTime: pt,
    } = apolloState[workId].details
    let quotesUrl = apolloState[workId]["quotes({\"pagination\":{\"limit\":1}})"]
    let primaryContributor_id: string;
    if (quotesUrl.totalCount > 0) quotesUrl = quotesUrl.webUrl.replace("https://www.goodreads.com", ""); else quotesUrl = null

    const awardsWon = apolloState[workId].details.awardsWon.map((e: any) => ({ category: e.category, designation: e.designation, name: e.name, awardedAt: e.awardedAt }))
    const { averageRating, ratingsCount, ratingsCountDist } = apolloState[workId].stats

    const work: Work = {
      originalTitle, publicationTime: pt, awardsWon, statsRating: { averageRating, ratingsCount, ratingsCountDist }
    }


    // ! series
    let bookSeries: BookSeries | null = null
    if (bookRawData.bookSeries.length > 0) {

      let seriesIndex = 0
      if (bookRawData.bookSeries.length > 1) {
        console.error("there is more than one series! ");
        console.log(bookRawData.bookSeries.map((e: any) => ({
          url: apolloState[e.series.__ref].webUrl,
          title: apolloState[e.series.__ref].title
        })))
        seriesIndex = (await readLine("there is more than one series! seriesIndex : "))
        console.log("🚀 ~ seriesIndex:", seriesIndex)

      }
      bookSeries = {
        position: bookRawData.bookSeries[seriesIndex].userPosition,
        seriesId: ""
      }

      // bookSeries.position = parseInt(bookSeries.position.match(/[0-9]/g).join(""))

      const series: Series = {
        title: apolloState[bookRawData.bookSeries[seriesIndex].series.__ref].title,
        booksLegacyIds: [],
        webUrl: apolloState[bookRawData.bookSeries[seriesIndex].series.__ref].webUrl.replace("https://www.goodreads.com", ""),
      }
      series.booksLegacyIds.push(LegacyId)

      seriesSchema.parse(series)

      const res = await SeriesColl.findOne({ title: series.title })
      if (res?._id) {
        res.booksLegacyIds.push(LegacyId)
        bookSeries.seriesId = res._id.toString()
        const { acknowledged } = await SeriesColl.updateOne(
          { _id: new ObjectId(res?._id) },
          { $set: { booksLegacyIds: res.booksLegacyIds } },
        )
      } else {
        const { insertedId } = await SeriesColl.insertOne(series)
        bookSeries.seriesId = insertedId.toString()
      }

    }

    // ! contributor
    const { name, profileImageUrl, webUrl } = apolloState[__ref]

    const primaryContributor: primaryContributor = {
      name, profileImageUrl, webUrl: webUrl.replace("https://www.goodreads.com", ""), role, booksWritten_id: [newBook_id.toString()]
    }

    primaryContributorSchema.parse(primaryContributor)

    const ContributorRes = await ContributorColl.findOne({ name })
    if (ContributorRes?._id) {
      primaryContributor_id = ContributorRes._id.toString()
      await ContributorColl.updateOne({ _id: new ObjectId(primaryContributor_id) }, { $addToSet: { booksWritten_id: newBook_id.toString() } })

    } else {
      const { insertedId } = await ContributorColl.insertOne(primaryContributor)
      primaryContributor_id = insertedId.toString()
    }


    const bookData: Book = {
      _id: newBook_id,
      details: {
        title, titleComplete, description, imageUrl, bookSeries: bookSeries || null, genres: bookGenres.map((e: any) => e.genre.name),
        format, numPages, publicationTime, publisher, isbn, isbn13, inLanguage: language.name, LegacyId,
        work, quotesUrl, primaryContributor_id,
      },
      copies_Id: []
    }

    bookSchema.parse(bookData)


    const { insertedId } = await BookColl.insertOne(bookData)
    console.log('insertedId', insertedId)


  }).catch(er => { console.log('er', er); return null })
}


// const ids = await topArabBooks("https://www.goodreads.com/list/show/8012._")

// ids.length = 1

// for await (const id of ids) {
await BookData(`https://www.goodreads.com/book/show/${"6381729"}`)
//   later(5_000)
// }

// process.exit()

// await axios.get(apolloState[series[0].__ref].webUrl).then(ee => {
//   let dataS = (ee.data.replaceAll(/\n/g, "")) // decodeHtmlNumeric

//   console.log(dataS.replace("ReactComponents.SeriesList", "sdfsdqf").match(/ReactComponents.SeriesList.*?responsiveSeriesPageControlsWrapper/)[0].match(/href="\/book\/show\/[0-9]*/g))
// }).catch(er => console.log('er', er))


export interface Book {
  _id: ObjectId,
  details: {
    LegacyId: string;
    title: string;
    titleComplete: string;
    numPages: number;
    format: "Paperback" | "Mass Market Paperback" | "hardcover" | "large print"
    bookSeries: BookSeries | null;
    work: Work;
    isbn: string;
    isbn13: string;
    genres: string[];
    description: string;
    publicationTime: number;
    imageUrl: string;
    inLanguage: string;
    publisher: string;
    quotesUrl: string;
    primaryContributor_id: string
  }
  copies_Id: string[]
}
interface BookSeries {
  seriesId: string
  position: string
}
interface Quotes {
  webUrl: string,
  totalCount: number
}
interface Work {
  originalTitle: string,
  publicationTime: number,
  awardsWon: awardsWon[],
  statsRating: StatsRating
}
interface awardsWon {
  category: string;
  designation: string;
  name: string;
  awardedAt: number
};

interface StatsRating {
  averageRating: number,
  ratingsCount: number,
  ratingsCountDist: number[]
}

interface Series {
  webUrl: string;
  title: string
  booksLegacyIds: string[];
}

interface primaryContributor {
  name: string,
  profileImageUrl: string,
  webUrl: string,
  role: "Author"
  booksWritten_id: string[]
}

export interface BookCopies {
  _id: ObjectId;
  book_id: string;
  copy_number: number;
  condition: "new" | "like new" | "good" | "worn";
  status: "rented" | "reserved" | "available" | "unavailable";
  last_rented_on: string | null
  maintenance_notes: string
  value_level: number;//1,2,3
  location: string;
}