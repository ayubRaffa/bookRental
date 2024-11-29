import axios from "axios";
import { bookReviews, bookQuote, ContributorScrapedInfo } from "../types"
import { scrape } from "../utils/backend";


export default {
  async ScrapeReviews(legacyId: string) {
    try {
      const data = await scrape(`https://www.goodreads.com/book/show/${legacyId}`)
      const apolloState = JSON.parse(data.match(/{"props":{.*?<\/script/)[0].slice(0, -8))
        .props.pageProps.apolloState

      let keys = Object.keys(apolloState)

      keys = keys.filter(e => {
        return (/^Review:kca:/).test(e)
      })
      // console.log("🚀 ~ keys:", keys)

      let r: bookReviews[] = []
      keys.forEach(k => {
        r.push({
          likeCount: apolloState[k].likeCount,
          rating: apolloState[k].rating,
          text: apolloState[k].text
        })
      })

      console.log(r)
      return r

    } catch (error) {
      console.log("🚀 ~ getViews ~ error:", error)
      return []

    }
  },
  async ScrapeQuotes(workLegacyId: string) {
    try {
      const data = await scrape(`https://www.goodreads.com/work/quotes/${workLegacyId}`)
      const r: bookQuote[] = []

      let q = data.match(/quoteText.*?<\/div/g).map((e: { match: (arg0: RegExp) => string[]; }) => {
        let text = e.match(/>.*?&#8213;/)[0].slice(1, -1).trim()
        r.push(text)
      })
      // let author = q.match(/authorOrTitle.*?<\/span/)[0].match(/>.*?</)[0].slice(1, -1).trim()

      console.log('r', r)
      return r


    } catch (error) {
      console.log("🚀 ~ getQuotes ~ error:", error)
      return []

    }
  },
  async ScrapeContributorData(workLegacyId: string | undefined): Promise<ContributorScrapedInfo | null> {
    if (!workLegacyId) return null
    try {
      let data = await scrape(`https://www.goodreads.com/author/show/${workLegacyId}`)
      let birthDay: string = data.match(/birthDate.*?[^<]*/)[0].slice(11).trim()
      let deathDate: string = data.match(/deathDate.*?[^<]*/)[0].slice(11).trim()

      const website: string = data.match(/Website.*?<\/a/)[0].match(/http.*?[^"]*/)[0]

      const bio: string = data.match(/freeTextauthor.*?<\/span/)[0].slice(41, -6).replaceAll(/href=".*?"/g, 'href=""')

      console.log({
        birthDay: new Date(birthDay).toISOString(),
        deathDate: new Date(deathDate).toISOString(),
        website,
        bio,

      })

      return {
        birthDay: new Date(birthDay).toISOString(),
        deathDate: new Date(deathDate).toISOString(),
        website,
        bio,

      }


    } catch (error) {
      console.log("🚀 ~ getQuotes ~ error:", error)
      return null

    }


  }

}



// getViews("https://www.goodreads.com/book/show/8077831")






// getQuotes("84457524")