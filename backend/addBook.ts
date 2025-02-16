import axios from "axios";
import { ObjectId } from 'mongodb'
import { connect, mongoDbClient } from "../server/mongo/connexions";
import { decodeHtmlNumeric, later, readLine, scrape } from "../utils/utils";


import readlineSync from "readline-sync"

import { object, type z } from "zod";
import { bookSchema, contributors_Ids, ContributorSchema, seriesSchema } from "../schema/dataStored";
import { getSeriesInfo } from "./authr";
import type { BOOK, CONTRIBUTOR, SERIES, WORK } from "../@types/types";

const c = await connect(mongoDbClient)


async function UpdateGenres() {

  const results = await c.Books.aggregate([
    { $unwind: "$details.subGenres" },
    {
      $group: {
        _id: "$details.subGenres",
        cunt: { $sum: 1 }
      }
    },
    {
      $sort: { cunt: -1 }
    },
    { $limit: 20 }
  ]).toArray()
  console.log("🚀 ~ Updategenres ~ results:", results)


  const genres = results.map((g) => g._id)

  const { matchedCount, upsertedCount, modifiedCount } = await c.genres.updateMany({}, {
    $set: {
      genres
    }
  }, { upsert: true })
  console.log("🚀 ~ UpdateGenres ~ matchedCount, upsertedCount, modifiedCount:", matchedCount, upsertedCount, modifiedCount)
}


async function topArabBooks(webUrl: string) {

  return axios(webUrl).then(e => {

    let data = (e.data.replaceAll(/\n/g, ""))

    const ids = data.match(/<table.*?<\/table/)[0].match(/<tr.*?<\/tr/g).map((ee: any) => {
      return ee.match(/\/book\/show\/[0-9]*/)[0].match(/[0-9]+/)[0]
    })

    return ids

  }).catch(er => { console.log('er', er); return null })
}
async function BookData(webUrl: string) {

  const data = await scrape(webUrl)

  // let data = (e.data.replaceAll(/\n/g, "")) // decodeHtmlNumeric

  const d = JSON.parse(data.match(/{"props":{.*?<\/script/)[0].slice(0, -8))
  const apolloState = d.props.pageProps.apolloState
  const legacyId = d.props.pageProps.params.book_id

  const res = await c.Books.findOne({ "details.legacyId": legacyId })
  if (res?._id) {
    console.error(`book already exist _id: ${res._id}`)
    return null
  }

  const newBook_id = new ObjectId()


  const book_id = apolloState.ROOT_QUERY[`getBookByLegacyId({\"legacyId\":\"${legacyId}\"})`].__ref
  const bookReviewCount = apolloState.ROOT_QUERY.getReviews?.totalCount || 0

  const bookRawData = apolloState[book_id]

  const {
    title, /* titleComplete, */ description, imageUrl,
    work: { __ref: workId },
    details: { format, numPages, publicationTime, publisher, isbn, isbn13, language },
    primaryContributorEdge: { role, node: { __ref } },
    secondaryContributorEdges
  } = bookRawData

  let bookSeries: BOOK["Series"] = null;

  let bookGenres = bookRawData.bookGenres.map((e: any) => e.genre.name)





  const { originalTitle,
    publicationTime: pt,
  } = apolloState[workId].details
  let quotesUrl = apolloState[workId]["quotes({\"pagination\":{\"limit\":1}})"]
  let primaryContributor: z.infer<typeof contributors_Ids>;
  let secondaryContributors: z.infer<typeof contributors_Ids>[] = []
  if (quotesUrl.totalCount > 0) quotesUrl = quotesUrl.webUrl.replace("https://www.goodreads.com/work/quotes/", ""); else quotesUrl = null

  const awardsWon = apolloState[workId].details.awardsWon.map((e: any) => ({ category: e.category, designation: e.designation, name: e.name, awardedAt: e.awardedAt }))
  const { averageRating, ratingsCount, ratingsCountDist } = apolloState[workId].stats

  const work: WORK["storedData"] = {
    originalTitle,
    publicationTime: pt ? new Date(pt).toISOString() : undefined,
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

      seriesIndex = parseInt(readlineSync.question("slug: "), 10)

      console.log("🚀 ~ seriesIndex:", seriesIndex)

    }


    // bookSeries.position = parseInt(bookSeries.position.match(/[0-9]/g).join(""))

    const seriesWebUrl = apolloState[bookRawData.bookSeries[seriesIndex].series.__ref].webUrl.replace("https://www.goodreads.com", ""),
      SeriesWork = await getSeriesInfo("https://www.goodreads.com/" + seriesWebUrl)
    const series: SERIES["storedData"] = {
      title: apolloState[bookRawData.bookSeries[seriesIndex].series.__ref].title,
      // allworks: SeriesWork,
      works: SeriesWork.article,
      desc: SeriesWork.desc,

      // worksTitles: SeriesWork.title,
      webUrl: seriesWebUrl,
    }
    console.log("🚀 ~ series:", series)


    console.log("parsing series")
    seriesSchema.parse(series)

    const res = await c.Series.findOne({ title: { $regex: new RegExp(series.title), $options: 'i' } })
    let series_id: string;
    if (res?._id) {
      series_id = res._id.toString()
      // await SeriesColl.updateOne(
      //   { _id: new ObjectId(res?._id) },
      //   { $addToSet: { books_ids: newBook_id } },
      // )
    } else {
      const { insertedId } = await c.Series.insertOne(series)
      series_id = insertedId.toString()
    }

    bookSeries = {
      series_id: new ObjectId(series_id),
      position: bookRawData.bookSeries[seriesIndex].userPosition
    }
  }

  // ! contributor 1
  const { name, profileImageUrl, legacyId: ContributorsLegacyId, webUrl: ContributorWebUrl, works: { totalCount } } = apolloState[__ref]

  const primaryContributorData: CONTRIBUTOR["storedData"] = {
    _id: new ObjectId(),
    name,
    profileImageUrl: profileImageUrl.replace("https://i.gr-assets.com/images/S/compressed.photo.goodreads.com", ""),
    legacyId: ContributorsLegacyId.toString() || ContributorWebUrl.replace("https://www.goodreads.com/author/show/", "").split(".")[0],
    totalCount
  }

  console.log("🚀 ~ primaryContributor:", primaryContributorData)

  console.log('parsing contributor')
  ContributorSchema.parse(primaryContributorData)

  const ContributorRes = await c.Contributors.findOne({ legacyId: primaryContributorData.legacyId })
  if (ContributorRes?._id) {
    primaryContributor = {
      _id: ContributorRes._id,
      role: role,
      primary: true
    }
  } else {
    const { insertedId } = await c.Contributors.insertOne(primaryContributorData)
    primaryContributor = {
      _id: insertedId,
      role: role,
      primary: true
    }
  }
  let contributors = [primaryContributor]

  // ! contributor 2
  if (secondaryContributorEdges.length > 0) {

    const secondaryContributorsData: (CONTRIBUTOR["storedData"] & { role: any })[] = secondaryContributorEdges.map((e: any) => {
      console.log("🚀 ~ constsecondaryContributorsData: ~ e:", e)
      const { node: { __ref }, role: secondaryContributorRole } = e
      console.log("🚀 ~ constsecondaryContributorsData: ~ apolloState[__ref]:", apolloState[__ref])
      const { name, profileImageUrl, webUrl, legacyId: secondaryContributorsLegacyId, webUrl: SContributorWebUrl, works } = apolloState[__ref]
      const returns: CONTRIBUTOR["storedData"] & { role: any } = {
        _id: new ObjectId(),
        // legacyId: secondaryContributorsLegacyId?.toString(),
        name,
        profileImageUrl: profileImageUrl?.replace("https://i.gr-assets.com/images/S/compressed.photo.goodreads.com", ""),
        webUrl: webUrl.replace("https://www.goodreads.com", ""),
        role: secondaryContributorRole,
        legacyId: secondaryContributorsLegacyId?.toString() || SContributorWebUrl?.replace("https://www.goodreads.com/author/show/", "")?.split(".")[0],
        totalCount: works?.totalCount
      }
      return returns
    })

    console.log("🚀 ~ forawait ~ secondaryContributors:", secondaryContributors)
    // throw " "


    for await (const cont of secondaryContributorsData) {
      console.log('parsing secondaryContributors', c)

      // ContributorSchema.parse(c)
      // throw "jkdsj"
      const CRes = await c.Contributors.findOne(cont?.legacyId ? { legacyId: cont.legacyId.toString() } : { name: cont.name })
      if (CRes?._id) {
        secondaryContributors.push({
          _id: CRes?._id,
          role: cont.role
        })

      } else {
        const { insertedId } = await c.Contributors.insertOne(cont)
        secondaryContributors.push({
          _id: insertedId,
          role: cont.role
        })
      }
      cont.role = undefined
      contributors.push(...secondaryContributors)

    }

  }
  console.log("🚀 ~ forawait ~ contributors:", contributors)

  // ! primary genres
  const primaryGenresFn = async () => {
    let pg: BOOK['details']['primaryGenres'] = []
    const g = bookGenres.join()

    if ((/non.+fiction/i).test(g)) pg.push("Non-Fiction")
    if ((/fiction/i).test(g)) pg.push("Fiction")
    if ((/children/i).test(g)) pg.push("Children's-literatures")
    if ((/classic/i).test(g)) pg.push("Classic")
    if ((/drama/i).test(g)) pg.push("Drama")
    if ((/young/i).test(g)) pg.push("Young-readers")
    // if ((/comics|manga/i).test(g)) pg.push("Comics")
    if ((/crime/i).test(g)) pg.push("Crime & Mystery")
    if (!pg.length) {
      console.error('primaryGenres not found')

      console.log("non-fiction  fiction  children's-literatures  classic  drama   young-adults   comics");

      pg = (readlineSync.question("primaryGenres: ")).toString().split(",") as typeof pg
    }




    return pg
  }
  let primaryGenres = await primaryGenresFn()
  console.log("🚀 ~ primaryGenres:", primaryGenres)


  // console.log("🚀 ~ bookGenres: 1", bookGenres)
  // bookGenres = bookGenres.filter((e: any) => !(/non.+fiction|fiction|children|classic|drama|crime|Audiobook/i).test(e))
  // console.log("🚀 ~ bookGenres: 2", bookGenres)


  if (!(/Arabic|French/).test(language.name)) {
    console.log('language', language)
    console.error("book not Arabic not French")
    language.name = readlineSync.question("lang : ")
  }

  const bookData: BOOK["storedData"] = {
    _id: newBook_id,
    details: {
      legacyId,
      title,
      // titleComplete,
      description,
      primaryGenres,
      subGenres: bookGenres,
      imageUrl: imageUrl?.replace("https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books", ""),
      format: format?.toLowerCase() || null,
      numPages,
      publicationTime: publicationTime ? new Date(publicationTime).toISOString() : undefined,
      publisher,
      isbn,
      isbn13,
      inLanguage: language.name,
      bookSeries,
      work,
      quotesUrl,
      reviewsCount: bookReviewCount,
      contributors,
      // secondaryContributors
    },
    addedDate: new Date().toISOString(),
    // copies_Id: [],
    numTimeRented: 0
  }

  console.log('parsing bookData')
  bookSchema.parse(bookData)

  console.log("🚀 ~ bookData:", bookData)

  const { insertedId } = await c.Books.insertOne(bookData)
  console.log('insertedId', insertedId)

  await UpdateGenres()



}


// const ids = await topArabBooks("https://www.goodreads.com/list/show/8012._")

// ids.length = 10

// for await (const id of ids) {

//   await BookData(`https://www.goodreads.com/book/show/${id}`)
//   // await later(5_000)
// }

// await BookData(`https://www.goodreads.com/book/show/${await readLine("legacyId")}`)




// async function ScrapeQuotes(quotesId: string) {
//   try {
//     const data = await scrape(`https://www.goodreads.com/work/quotes/${quotesId}`)
//     const r: {
//       quote: string | null,
//       likeCount: number | null
//     }[] = []
//     let q = data.match(/class=['"]quote['"].*?class=['"]quote['"]/ig).map((e: { match: (arg0: RegExp) => string[]; }) => {
//       // console.count("first")
//       let text: any = e.match(/<blockquote class=['"]quoteBody['"]>.*?blockquote>/)
//       text &&= text[0].trim()
//       let like: any = e.match(/likesCount['"]> *[0-9]*/)
//       like &&= parseInt(like[0].slice(12).trim())

//       if (!text) {
//         let text: any = e.match(/<div class=['"]quoteText['"]>.*?<\/div>/)
//         text &&= text[0].replace(/\/.*?['"]/, "#")
//       }
//       if (!like) {
//         let like: any = e.match(/[0-9] *likes/)
//         like &&= parseInt(like[0].slice(-5).trim(), 10)
//       }


//       r.push({
//         quote: text as string,
//         likeCount: like
//       })
//     })

//     // let author = q.match(/authorOrTitle.*?<\/span/)[0].match(/>.*?</)[0].slice(1, -1).trim()

//     // console.log('r', r)
//     return r


//   } catch (error) {
//     console.log("🚀 ~ getQuotes ~ error:", error)
//     return []

//   }
// }

// console.log(await ScrapeQuotes("3258721-a-dirty-job"))




// ScrapeContributorData("1503841._#")