import { memo, useMemo } from 'react'
import { BarChart, Bar, Legend, ReferenceArea, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Rectangle, Label } from 'recharts';
import { bookFullDetails } from '../../../types'
import RatingsSummary from './RatingsSummary';
import { dataset } from '@/utils/utils';
// import { RAWG_API } from '../../../../../types/games.js'
// import { client, fetch } from '../hcClient.js'

//  const Ratings: ReturnType<typeof BookDetailsOptions>["queryFn"]
// const Ratings: typeof client.api.books.info[":_id"]



function Chart({ data }: { data: ReturnType<typeof dataset> }) {
  // console.log("🚀 ~ Chart ~ data:", data)
  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

  return (data) ? (

    <div className='lg:w-[35rem] md:w-[30rem]  w-96 h-80'>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          desc="the number of ratings  "
          width={200}
          height={50}
          data={data}
          margin={{
            top: 15,
            right: 0,
            left: 0,
            bottom: 5,
          }}
          className="[&_.recharts-tooltip-cursor]:fill-[#ccc4]"
          barSize={25}
        >
          {/* <CartesianGrid stroke="#3d3d3d" strokeDasharray="6 6" /> */}
          <Bar
            dataKey="count"
            // fill="#8884d8"
            label={{ position: 'top', fontSize: '1.2rem' }}
          >
            {data.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % 20]} stroke="none" />
            ))}
          </Bar>

          {/* @ts-expect-error ___  */}
          <XAxis dataKey="title" />
          <Tooltip
            payload={[{ name: 'percent', color: 'blue', dataKey: 'percent', stroke: '#fff', value: 'percent' }]}
            wrapperStyle={{ color: 'red', backgroundColor: '#000' }}
            labelClassName="text-red"
            contentStyle={{ backgroundColor: '#ebebeb' }}
            labelStyle={{ color: 'red' }}
          />

          {/* <Bar dataKey="percent" fill="#8884d8" activeBar={<Rectangle fill="pink" stroke="blue" />} /> */}
          {/* <Bar dataKey="count" fill="#82ca9d" activeBar={<Rectangle fill="gold" stroke="purple" />} /> */}

          {/*  @ts-expect-error ___  */}
          <YAxis dataKey="count">
            {/* <Label style={{ fontSize: '.8rem', translate: '-10px 0px' }} value={'ratings'}  offset={-15} angle={-90} /> */}
          </YAxis>
          {/* <Legend /> */}
          {/* <ReferenceArea /> */}
          {/* <ReferenceDot /> */}
          {/* <Brush /> */}
        </BarChart>
      </ResponsiveContainer>
    </div>


  ) : (
    <div>qsdf</div>
  )
}


function BookStats({ ratings }: { ratings: bookFullDetails["book"]["details"]["work"]["statsRating"] }) {
  const data = dataset(ratings)
  return ratings ? (
    <div className=" h-80 flex flex-col-reverse md:flex-row items-center w-full gap-6 px-4">
      <div className="basis-1/3 grow-0 flex flex-col gap-3">
        <span className="text-secondary-foreground uppercase">
          rating counts
          :
          {' '}
          {ratings.ratingsCount}
        </span>
        <RatingsSummary data={data} />
      </div>
      <Chart data={data} />
    </div>
  ) : <></>
}

export default memo(BookStats)
