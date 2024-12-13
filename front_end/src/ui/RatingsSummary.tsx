import { dataset } from '@/utils/utils'
import { memo } from 'react'
import { Trans, useTranslation } from 'react-i18next'

function RatingsSummary({ data }: { data: ReturnType<typeof dataset> }) {
  // useTranslation(['gameDetails'])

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
              <Trans ns="gameDetails" i18nKey="stats.summary.s1">of readers find this book exceptional</Trans>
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
                <Trans ns="gameDetails" i18nKey="stats.summary.s2">of readers do recommend this book </Trans>
              </p>
            </>
          )
          : d.title === 'meh'
            ? (
              <>
                <strong className="px-2">{d.percent}</strong>
                {' % '}
                <p>
                  <Trans ns="gameDetails" i18nKey="stats.summary.s3">of readers find this book  average</Trans>
                </p>
              </>
            )
            : (
              <>
                <strong className="px-2">{d.percent}</strong>
                {' % '}
                <p>
                  <Trans ns="gameDetails" i18nKey="stats.summary.s4">of readers didn&apos;t like this book</Trans>
                </p>
              </>
            )}
    </div>
  )
}

export default memo(RatingsSummary)
