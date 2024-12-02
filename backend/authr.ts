import axios from "axios";




// axios.get("https://www.goodreads.com/author/show/2310121.Rhiannon_Frater")
//   .then(e => {
//     let data = (e.data.replaceAll(/\n/g, "")) // decodeHtmlNumeric
//     // console.log("🚀 ~ data:", data)
//     let description = data.match(/freeTextContainerauthor.*?<\/span/)[0].split(/\">|<\/span/)[1]

//     console.log("🚀 ~ description:", description)
//   })


export async function getSeriesInfo(url: string) {
  return axios.get(url)
    .then(e => {
      let data = (e.data.replaceAll(/\n/g, "")) // decodeHtmlNumeric
      // console.log("🚀 ~ data:", data)
      let desc = data.match(/class="u-paddingBottomSmall".*?expandableHtml.*?gr-buttonAsLink u-marginLeftTiny/)
      desc &&= desc[0].match(/span.*?>.*?span>/)[0]
        .match(/>.*?</)[0].slice(1, -1)
      console.log("🚀 ~ article ~ desc:", desc)

      const article = data.match(/objectLockupContent.*?want to read/ig).map((e: any) => {
        let legacyId = e.match(/href="\/book\/show\/.*?[^"]+/)[0].match(/[0-9]+/)[0]
        let img = e.match(/compressed.photo.goodreads.com\/books.*?[^"]+/)
        if (img) img = img[0].split("compressed.photo.goodreads.com/books")[1]
        let name = e.match(/itemprop="name".*?<\/span/)[0].match(/>.*?</)[0].slice(1, -1)
        // if (!img) return;
        const a = {
          legacyId,
          img,
          name
        }
        return a


        // console.log('url', name)
      })

      return { article, desc }

    })
}


