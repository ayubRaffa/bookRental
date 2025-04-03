import { dataset } from '@/utils/utils'
import { t } from 'i18next'
import { memo } from 'react'

function RatingsSummary({ data }: { data: ReturnType<typeof dataset> }) {

  const d = data.sort((a, b) => b.count - a.count)[0]


  if (!d) return <div></div>
  return (
    <div>
      {d.title === 'exceptional'
        ? (
          <>
            <strong className="px-2">{d.percent}</strong>
            {' % '}
            <p>
              {
                t("bookInfo:stats.summary.s1")
              }
            </p>
          </>
        )
        : d.title === 'recommended'
          ? (
            <>
              <strong className="px-2">
                {d.percent}
                {' % '}
              </strong>
              <p>
                {
                  t("bookInfo:stats.summary.s2")
                }
              </p>
            </>
          )
          : d.title === 'meh'
            ? (
              <>
                <strong className="px-2">{d.percent}</strong>
                {' % '}
                <p>
                  {
                    t("bookInfo:stats.summary.s3")
                  }
                </p>
              </>
            )
            : (
              <>
                <strong className="px-2">{d.percent}</strong>
                {' % '}
                <p>
                  {
                    t("bookInfo:stats.summary.s4")
                  }
                </p>
              </>
            )}
    </div>
  )
}

export default memo(RatingsSummary)
