import axios from "axios";
import { bookReviewsType, bookQuoteType } from "../utils/types"

async function getViews(url: string) {
  try {
    let { data } = await axios.get(url)
    data = (data.replaceAll(/\n/g, "")) // decodeHtmlNumeric

    data = JSON.parse(data.match(/{"props":{.*?<\/script/)[0].slice(0, -8))
    const apolloState = data.props.pageProps.apolloState

    let keys = Object.keys(apolloState)

    keys = keys.filter(e => {
      return (/^Review:kca:/).test(e)
    })
    // console.log("🚀 ~ keys:", keys)

    let r: bookReviewsType[] = []
    keys.forEach(k => {
      r.push({
        likeCount: apolloState[k].likeCount,
        rating: apolloState[k].rating,
        text: apolloState[k].text
      })
    })

    console.log(r)

  } catch (error) {
    console.log("🚀 ~ getViews ~ error:", error)

  }
}

// getViews("https://www.goodreads.com/book/show/8077831")



export async function getQuotes(workId: string) {
  try {
    let { data } = await axios.get(`https://www.goodreads.com/work/quotes/${workId}`)
    data = (data.replaceAll(/\n/g, "")) // decodeHtmlNumeric
    const r: bookQuoteType[] = []

    let q = data.match(/quoteText.*?<\/div/g).map((e: { match: (arg0: RegExp) => string[]; }) => {
      let text = e.match(/>.*?&#8213;/)[0].slice(1, -1).trim()
      r.push(text)
    })
    // let author = q.match(/authorOrTitle.*?<\/span/)[0].match(/>.*?</)[0].slice(1, -1).trim()

    console.log('r', r)
    return r


  } catch (error) {
    console.log("🚀 ~ getQuotes ~ error:", error)

  }
}


// getQuotes("84457524")