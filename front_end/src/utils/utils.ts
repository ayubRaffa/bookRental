
import { TFunction } from 'i18next'
import { BOOK } from '../../../@types/types'

// import { RefObject } from 'react'
// import { differenceInYears, intervalToDuration, parse } from 'date-fns'
// import { TFunction } from 'i18next'

// export function colorFn(value: number | undefined, options?: { a?: number, invert?: boolean, t?: number }) {
//   if (!value) return undefined
//   const { a = 1, invert = false, t = 1 } = options || {}
//   let s = value * 20
//   // if (typeof s === 'string') s = parseInt(s, 10)

//   s = s > 100 ? 100 : (s < 0 ? 0 : s)

//   s /= t || 1

//   let g = Math.floor((255 * (s - 20)) / 100)
//   let r = Math.floor((255 * (100 - s)) / 100) * (1 + 0.5)
//   const b = 0
//   if (invert) {
//     g = 255 - g
//     r = 255 - r
//   }
//   return `RGBA(${r},${g},${b},${a})`
// }

// export function Score({ r, m, d = ' ' }:{ r?:number | null, m?:number | null, d?:string }) {
//   let score = 0
//   const metacritic = m ?? 0
//   const rating = r ?? 0
//   score = rating > metacritic ? rating : metacritic
//   return Math.round(score) > 0 ? Math.round(score) : d
// }

// export function decodeHtmlNumeric(str:string) {
//   if (!(/&#([0-9]{1,7});/).test(str || '')) return str
//   return str.replace(/&#([0-9]{1,7});/g, (g, m1) => String.fromCharCode(parseInt(m1, 10))).replace(/&#[xX]([0-9a-fA-F]{1,6});/g, (g, m1) => String.fromCharCode(parseInt(m1, 16)));
// }


// export function setHeighResBackground(bg:string, largerBg:string, ref:RefObject<HTMLDivElement>) {
//   const current = ref.current as HTMLDivElement
//   const img = new Image()
//   // const a = bg.split(/--/)
//   img.src = largerBg
//   img.onload = () => {
//     current.style.backgroundImage = `url('${img.src}')`
//     current?.classList.remove('loading')
//   }
//   current.className += ' loading relative overflow-hidden'
// }

// export function setHeighResImg(srcset:string, ref:RefObject<HTMLImageElement>) {
//   const current = ref.current as HTMLImageElement
//   const img = new Image()
//   img.srcset = srcset
//   img.onload = () => {
//     current.srcset = img.srcset;
//     (current.parentElement as HTMLDivElement)?.classList.remove('loading')
//     current?.classList.replace('md:h-screen', 'h-full')
//     // current?.classList.replace('hidden', ' ')
//   }
//   img.onloadstart = () => {
//     (current.parentElement as HTMLDivElement).className += ' loading relative overflow-hidden '
//     current.className += ' md:h-screen '
//   }
// }

// export function calculateFullAge(dob:string) {
//   const birthDate = parse(dob, 'yyyy-mm-dd', new Date());
//   const { years, months, days } = intervalToDuration({ start: birthDate, end: new Date() });
//   return { years, months, days };
// }

// export function calculateAge(dob:string) {
//   const d = parse(dob, 'yyyy-mm-dd', new Date());
//   const age = differenceInYears(new Date(), d);
//   return age;
// }

// export function formatBytes({ Bytes, GBytes, t, decimals = 0 }:{ Bytes?:number | undefined, GBytes?:number | undefined, t:TFunction, decimals?:number }) {
//   if ((!GBytes || !+GBytes) && (!Bytes || !+Bytes)) return [' ', '']

//   const bytes = Bytes || (GBytes as number) * 1_000_000_000 // 1_073_741_824

//   const k = 1024
//   const dm = decimals < 0 ? 0 : decimals
//   const sizes = ['Bytes', 'kb', 'mb', 'gb', 'tb', 'pb', 'eb', 'zb', 'yb']

//   const i = Math.floor(Math.log(bytes) / Math.log(k))

//   return [parseFloat((bytes / k ** i).toFixed(dm)).toString(), t(`translation:specs.${sizes[i]}`, sizes[i])]
// }

// export const osSpaceNeeded = () => 75

export const dataset = (data: BOOK["details"]["work"]["statsRating"]) => {
  const titles = ["worst", "skip", "meh", "recommended", "exceptional"]
  // const d = data.ratingsCountDist
  return data.ratingsCountDist.map((e, i) => {
    return {
      id: i + 1,
      title: titles[i],
      count: e,
      percent: (e / data.ratingsCount * 100).toFixed(2)
    }
  })
}


export function formatBytes({ Bytes, GBytes, t, decimals = 0 }: { Bytes?: number | undefined, GBytes?: number | undefined, t: TFunction<"user">, decimals?: number }) {
  if ((!GBytes || !+GBytes) && (!Bytes || !+Bytes)) return [' ', '']

  const bytes = Bytes || (GBytes as number) * 1_000_000_000 // 1_073_741_824

  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'kb', 'mb', 'gb', 'tb', 'pb', 'eb', 'zb', 'yb']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return [parseFloat((bytes / k ** i).toFixed(dm)).toString(), t(`translation:specs.${sizes[i]}`, sizes[i])]
}
