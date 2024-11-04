import axios from "axios";
import { ObjectId } from 'mongodb'
import { connect, mongoDbClient } from "../server/mongo/connexions";
import { later, readLine } from "../server/utils/backend";
import {
  type BookType,
  type ContributorType,
  type SeriesType,
  type BookCopiesType,
  type WorkType,
  type bookSeriesType
} from "../server/utils/types";

import readlineSync from "readline-sync"

import { object, type z } from "zod";
import { bookSchema, ContributorSchema, seriesSchema } from "../server/schema/data";

export const c = await connect(mongoDbClient)
const BookColl = c.Books
const SeriesColl = c.Series
const ContributorColl = c.Contributors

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
    const bookReviewCount = apolloState.ROOT_QUERY.getReviews.totalCount

    const bookRawData = apolloState[book_id]

    const {
      title, titleComplete, description, imageUrl,
      work: { __ref: workId },
      details: { format, numPages, publicationTime, publisher, isbn, isbn13, language },
      primaryContributorEdge: { role, node: { __ref } },
      secondaryContributorEdges
    } = bookRawData

    let bookSeries: bookSeriesType = null

    let bookGenres = bookRawData.bookGenres.map((e: any) => e.genre.name)


    const { originalTitle,
      publicationTime: pt,
    } = apolloState[workId].details
    let quotesUrl = apolloState[workId]["quotes({\"pagination\":{\"limit\":1}})"]
    let primaryContributor_id: ObjectId;
    let secondaryContributors_ids: ObjectId[] = []
    if (quotesUrl.totalCount > 0) quotesUrl = quotesUrl.webUrl.replace("https://www.goodreads.com", ""); else quotesUrl = null

    const awardsWon = apolloState[workId].details.awardsWon.map((e: any) => ({ category: e.category, designation: e.designation, name: e.name, awardedAt: e.awardedAt }))
    const { averageRating, ratingsCount, ratingsCountDist } = apolloState[workId].stats

    const work: WorkType = {
      originalTitle,
      publicationTime: pt,
      awardsWon,
      statsRating: { averageRating, ratingsCount, ratingsCountDist }
    }


    // ! series
    if (bookRawData.bookSeries.length > 0) {

      let seriesIndex = 0
      if (bookRawData.bookSeries.length > 1) {
        console.error("there is more than one series! ");
        console.log(bookRawData.bookSeries.map((e: any) => ({
          url: apolloState[e.series.__ref].webUrl,
          title: apolloState[e.series.__ref].title
        })))

        seriesIndex = readlineSync.question("slug: ")

        // seriesIndex = prompt("klsdjf: ")
        console.log("🚀 ~ seriesIndex:", seriesIndex)

      }


      // bookSeries.position = parseInt(bookSeries.position.match(/[0-9]/g).join(""))

      const series: SeriesType = {
        title: apolloState[bookRawData.bookSeries[seriesIndex].series.__ref].title,
        books_ids: [newBook_id],
        webUrl: apolloState[bookRawData.bookSeries[seriesIndex].series.__ref].webUrl.replace("https://www.goodreads.com", ""),
      }

      seriesSchema.parse(series)

      const res = await SeriesColl.findOne({ title: series.title })
      let series_id: string;
      if (res?._id) {
        series_id = res._id.toString()
        await SeriesColl.updateOne(
          { _id: new ObjectId(res?._id) },
          { $addToSet: { books_ids: newBook_id } },
        )
      } else {
        const { insertedId } = await SeriesColl.insertOne(series)
        series_id = insertedId.toString()
      }

      bookSeries = {
        series_id,
        position: bookRawData.bookSeries[seriesIndex].userPosition
      }
    }

    // ! contributor 1
    const { name, profileImageUrl, webUrl } = apolloState[__ref]

    const primaryContributor: ContributorType = {
      _id: new ObjectId(),
      name,
      profileImageUrl: profileImageUrl.replace("https://i.gr-assets.com/images/S/compressed.photo.goodreads.com", ""),
      webUrl: webUrl.replace("https://www.goodreads.com", ""),
      role,
      // booksWritten_id: [newBook_id.toString()]
    }

    ContributorSchema.parse(primaryContributor)

    const ContributorRes = await ContributorColl.findOne({ name, role })
    if (ContributorRes?._id) {
      primaryContributor_id = ContributorRes._id
      // await ContributorColl.updateOne({ _id: new ObjectId(primaryContributor_id) }, { $addToSet: { booksWritten_id: newBook_id } })

    } else {
      const { insertedId } = await ContributorColl.insertOne(primaryContributor)
      primaryContributor_id = insertedId
    }


    // ! contributor 2
    if (secondaryContributorEdges.length > 0) {

      const secondaryContributors: ContributorType[] = secondaryContributorEdges.map((e: any) => {
        const { node: { __ref }, role } = e
        console.log("🚀 ~ apolloState[__ref]:", apolloState[__ref])
        const { name, profileImageUrl, webUrl } = apolloState[__ref]
        const returns: ContributorType = {
          _id: new ObjectId(),
          name,
          profileImageUrl: profileImageUrl?.replace("https://i.gr-assets.com/images/S/compressed.photo.goodreads.com", ""),
          webUrl: webUrl.replace("https://www.goodreads.com", ""),
          role,
          // booksWrittsdfenqz_id: [newBook_id.toString()]
        }
        return returns
      })

      for await (const c of secondaryContributors) {
        ContributorSchema.parse(c)

        const CRes = await ContributorColl.findOne({ name: c.name, role })
        if (CRes?._id) {
          secondaryContributors_ids.push(CRes._id)
          // await ContributorColl.updateOne({ _id: new ObjectId(CRes?._id) },
          //   {
          //     $addToSet: {
          //       booksWritten_id: newBook_id.toString()
          //     }
          //   })

        } else {
          const { insertedId } = await ContributorColl.insertOne(c)
          secondaryContributors_ids.push(insertedId)
        }

      }

    }

    // ! primary genres
    const primaryGenres = async () => {
      let pg: BookType['details']['primaryGenres'] = []
      const g = bookGenres.join()

      if ((/non.+fiction/i).test(g)) pg.push("non-fiction")
      if ((/fiction/i).test(g)) pg.push("fiction")
      if ((/children/i).test(g)) pg.push("children's-literatures")
      if ((/classic/i).test(g)) pg.push("classic")
      if ((/drama/i).test(g)) pg.push("drama")
      if ((/young/i).test(g)) pg.push("young-adults")
      if ((/comics|manga/i).test(g)) pg.push("comics")
      if (!pg.length) {
        console.error('primaryGenres not found')
        console.log("non-fiction  fiction  children's-literatures  classic  drama   young-adults   comics");

        pg = (await readLine(bookGenres)).toString().split(",") as typeof pg
      }

      return pg
    }

    if ((/Arabic|French/).test(language.name)) {
      throw "book not Arabic not French"
    }

    const bookData: BookType = {
      _id: newBook_id,
      details: {
        LegacyId,
        title,
        titleComplete,
        description,
        primaryGenres: await primaryGenres(),
        subGenres: bookGenres,
        imageUrl,
        format: format.toLowerCase(),
        numPages,
        publicationTime,
        publisher,
        isbn,
        isbn13,
        inLanguage: language.name,
        bookSeries,
        work,
        quotesUrl,
        reviewsCount: bookReviewCount,
        primaryContributor_id,
        secondaryContributors_ids
      },
      addedDate: new Date().toISOString(),
      copies_Id: [],
      numTimeRented: 0
    }

    bookSchema.parse(bookData)

    console.log("🚀 ~ bookData:", bookData)

    const { insertedId } = await BookColl.insertOne(bookData)
    console.log('insertedId', insertedId)


  }).catch(er => { console.log('er', er); return null })
}


// const ids = await topArabBooks("https://www.goodreads.com/list/show/8012._")

// ids.length = 1

// for await (const id of ids) {

await BookData(`https://www.goodreads.com/book/show/${await readLine("legacyId")}`)
//   later(5_000)
// }

// process.exit()
// await axios.get(apolloState[series[0].__ref].webUrl).then(ee => {
//   let dataS = (ee.data.replaceAll(/\n/g, "")) // decodeHtmlNumeric

//   console.log(dataS.replace("ReactComponents.SeriesList", "sdfsdqf").match(/ReactComponents.SeriesList.*?responsiveSeriesPageControlsWrapper/)[0].match(/href="\/book\/show\/[0-9]*/g))
// }).catch(er => console.log('er', er))


// export interface Book {
//   _id: ObjectId,
//   details: {
//     LegacyId: string;
//     title: string;
//     titleComplete: string;
//     numPages: number;
//     format: "Paperback" | "Mass Market Paperback" | "hardcover" | "large print"
//     bookSeries: BookSeries | null;
//     work: Work;
//     isbn: string | null;
//     isbn13: string | null;
//     genres: string[];
//     description: string;
//     publicationTime: number;
//     imageUrl: string;
//     inLanguage: string;
//     publisher: string;
//     quotesUrl: string;
//     primaryContributor_id: string;
//     secondaryContributors_ids: string[]

//   }
//   copies_Id: string[],
// }
// interface BookSeries {
//   series_id: string
//   position: string
// }
// interface Quotes {
//   webUrl: string,
//   totalCount: number
// }
// interface Work {
//   originalTitle: string,
//   publicationTime: number,
//   awardsWon: awardsWon[],
//   statsRating: StatsRating
// }
// interface awardsWon {
//   category: string;
//   designation: string;
//   name: string;
//   awardedAt: number
// };

// interface StatsRating {
//   averageRating: number,
//   ratingsCount: number,
//   ratingsCountDist: number[]
// }

// interface Series {
//   webUrl: string;
//   title: string
//   books_ids: string[];
// }



// export interface BookCopies {
//   _id: ObjectId;
//   book_id: string;
//   copy_number: number;
//   condition: "new" | "like new" | "good" | "worn";
//   status: "rented" | "reserved" | "available" | "unavailable";
//   last_rented_on: string | null
//   maintenance_notes: string
//   value_level: number;//1,2,3
//   location: string;
// }