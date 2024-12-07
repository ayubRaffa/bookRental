import axios from "axios";
import { bookReviews, bookQuote, ContributorScrapedInfo } from "../types"
import { scrape } from "../utils/backend";
import { HTTPException } from 'hono/http-exception'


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
  async ScrapeQuotes(quotesId: string) {
    try {
      const data = await scrape(`https://www.goodreads.com/work/quotes/${quotesId}`)
      const r: {
        quote: string | null,
        likeCount: number | null
      }[] = []
      let q = data.match(/class=['"]quote['"].*?class=['"]quote['"]/ig).map((e: { match: (arg0: RegExp) => string[]; }) => {
        // console.count("first")
        let text: any = e.match(/<blockquote class=['"]quoteBody['"]>.*?blockquote>/)
        text &&= text[0].trim()
        let like: any = e.match(/likesCount['"]> *[0-9]*/)
        like &&= parseInt(like[0].slice(12).trim())

        if (!text) {
          text = e.match(/<div class=['"]quoteText['"]>.*?<\/div>/)
          text &&= text[0].replace(/\/.*?['"]/, "#").trim()
        }
        if (!like) {
          like = e.match(/[0-9] *likes/)
          like &&= parseInt(like[0].slice(-5).trim(), 10)
        }

        if (text) {
          r.push({
            quote: text as string,
            likeCount: like
          })
        }
      })
      if (!r) throw "r is empty"
      return r


    } catch (error) {
      console.log("🚀 ~ getQuotes ~ error:", error)
      throw new HTTPException(404, { message: "no quotes where found" })

    }
  },
  async ScrapeContributorData(workLegacyId: string | undefined): Promise<ContributorScrapedInfo | null> {
    if (!workLegacyId) return null
    try {
      let data = await scrape(`https://www.goodreads.com/author/show/${workLegacyId}`)
      let birthDay: string = data.match(/birthDate.*?[^<]*/)
      birthDay &&= birthDay[0].slice(11).trim()
      let deathDate: string = data.match(/deathDate.*?[^<]*/)
      deathDate &&= deathDate[0].slice(11).trim()

      let bornIn = data.match(/dataTitle["']> *born *<\/div>[^<]*/i)
      bornIn &&= bornIn[0].replace(/dataTitle["']> *born *<\/div>/i, "").trim()

      let website = data.match(/Website.*?<\/a/)
      website &&= website[0].match(/http.*?[^"]*/)
      website &&= website[0]

      let bio: string = data.match(/freeTextauthor.*?<\/span/)
      bio &&= bio[0].replace(/.*?>/, "").slice(0, -6).replaceAll(/href=['"].*?['"]/g, 'href=""')

      console.log({
        birthDay: birthDay ? new Date(birthDay).toISOString() : null,
        deathDate: deathDate ? new Date(deathDate).toISOString() : null,
        bornIn,
        website,
        bio,
      })

      return {
        birthDay: new Date(birthDay).toISOString(),
        deathDate: new Date(deathDate).toISOString(),
        website,
        bio,
        bornIn
      }


    } catch (error) {
      console.log("🚀 ~ getQuotes ~ error:", error)
      return null

    }
  }
}


