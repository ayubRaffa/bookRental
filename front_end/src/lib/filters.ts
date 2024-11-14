import { primaryGenres as G, sortBy as S } from '../../../schema/queries'
import { z } from 'zod'

type primaryGenresSchema = z.infer<typeof G>
// const primaryGenres: primaryGenresSchema = [
//   "Children's-literatures",
//   'Classic',
//   'Crime & Mystery',
//   'Drama',
//   'Fiction',
//   'Non-Fiction',
//   'Young-readers',
// ]
const sortBySchema = S.array()
export const sorting: z.infer<typeof sortBySchema> = [
  "most-read",
  "most-reviewed",
  "rating",
  "recently-added"

]


export const PrimaryGenresData: {
  id: primaryGenresSchema[0],
  name: string,
  guid: string,
  desc: string
}[] = [{
  id: "Fiction",
  name: "beyond reality",
  guid: "If you love exploring worlds beyond reality and letting your imagination roam freely, fiction is your realm. Ideal for those seeking epic adventures, intriguing characters, and captivating storytelling.",
  desc: "Dive into worlds beyond imagination, where every page takes you deeper into adventures, mysteries, and realms unknown. Lose yourself in tales where anything is possible"
},
{
  id: "Non-Fiction",
  name: "True Chronicles",
  guid: "Curious about real-life stories, knowledge, and personal growth? Non-fiction brings the world’s truths to your fingertips, offering insights into history, science, and inspirational lives",
  desc: "Discover the real stories that shape our world. From inspiring biographies to groundbreaking explorations, these books bring the truth to life in fascinating detail"
}
    ,
{
  id: "Crime & Mystery",
  name: "Under the Shadows",
  guid: "Are you a puzzle solver at heart? If you crave suspense, twists, and unraveling mysteries, this genre will keep you on the edge of your seat. Perfect for those drawn to the thrill of discovery",
  desc: "Step into the dark side, where secrets unravel, and mysteries beg to be solved. Perfect for those who love suspense, thrilling twists, and the thrill of the unknown"
}
    ,
{
  id: "Drama",
  name: "Heartfelt Tales",
  guid: "Love stories that touch the soul? Drama dives deep into life’s highs and lows, offering emotionally rich narratives that reflect the beauty and struggle of the human experience",
  desc: "Immerse yourself in tales of love, loss, and everything in between. These stories capture the essence of human emotion and the complexity of life’s most compelling moments"
}
    ,
{
  id: "Young-readers",
  name: "Young Explorers",
  guid: "For young explorers ready to go on fun-filled adventures! This genre sparks curiosity and imagination, making reading an exciting journey of discovery",
  desc: "Adventure is calling, young explorer! Unlock new worlds and meet heroes like you—brave, curious, and ready for anything"
}
    ,
{
  id: "Children's-literatures",
  name: "Bright Beginnings",
  guid: "Perfect for the youngest dreamers, these stories bring magic, joy, and a sense of wonder. They’re all about sparking little imaginations and opening doors to enchanted worlds",
  desc: "Where magic lives and wonder thrives! A collection of tales that enchant, inspire, and bring joy to little ones ready to explore the world of books"
}]
