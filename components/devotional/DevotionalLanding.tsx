import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpen, Clock, Gift, Headphones, NotebookPen } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { getStoreLinks } from '@/lib/store-links'
import { appDownloadUrl, formatDate, getLocalisedContent, isToday, type Devotional } from '@/lib/devotional'
import { InnerPage } from '@/components/home/frame'
import { Phone } from '@/components/home/preview'
import { StoreBadges } from '@/components/home/store-badges'

export default async function DevotionalLanding({
  devotional,
  locale,
  requestedDate,
}: {
  devotional: Devotional | null
  locale: string
  requestedDate?: string
}) {
  const [t, stores] = await Promise.all([getTranslations(), getStoreLinks()])
  const translated = devotional && getLocalisedContent(devotional, locale)
  const title = translated?.title || devotional?.title
  const excerpt = translated?.content || devotional?.content
  const verse = translated?.memoryVerse ?? devotional?.memoryVerse
  const earlier = requestedDate && (!devotional || !isToday(devotional.date))
  const unavailable = requestedDate
    ? t('Devotional.unavailableForDate', { date: formatDate(requestedDate + 'T00:00:00Z', locale) })
    : t('Devotional.unavailableTitle')
  return (
    <InnerPage variant="reading" download="#download">
      <main>
        <article className="reading-layout">
          <div className="reading-copy">
            {earlier && (
              <div className="reading-note">
                {t(devotional ? 'Devotional.notToday' : 'Devotional.missingDateNote')}
                <Link href="/devotional">
                  {t('Devotional.todayLink')} <ArrowRight size={15} />
                </Link>
              </div>
            )}
            <div className="reading-meta">
              <span>
                <BookOpen size={18} /> {t('Devotional.badge')}
              </span>
              {devotional && <time dateTime={devotional.date}>{formatDate(devotional.date, locale)}</time>}
              {devotional?.estReadTime != null && (
                <span>
                  <Clock size={15} />
                  {t('Devotional.readMin', { n: devotional.estReadTime })}
                </span>
              )}
            </div>
            <h1>{title || unavailable}</h1>
            {devotional && <p className="reading-author">{devotional.author || t('Devotional.by')}</p>}
            {verse?.content && (
              <blockquote>
                <p>“{verse.content.replace(/^[“"]|[”"]$/g, '')}”</p>
                <cite>{verse.passage}</cite>
              </blockquote>
            )}
            {excerpt && <p className="reading-excerpt">{excerpt}</p>}
            {!devotional && <p className="reading-excerpt">{t('Home.devotionals.body')}</p>}
            <a className="day-button" href={appDownloadUrl}>
              {t(devotional ? 'Devotional.readOn' : 'Devotional.downloadBtn')} <ArrowRight size={19} />
            </a>
          </div>
          <div className="reading-art">
            <Image src="/home/day/evening.webp" alt="" width={1774} height={887} priority unoptimized />
          </div>
        </article>
        <section id="download" className="reader-download">
          <div className="day-width">
            <div>
              <h2>{t('Devotional.appHeading')}</h2>
              <ul>
                <li>
                  <BookOpen />
                  {t('Devotional.readBenefit')}
                </li>
                <li>
                  <Headphones />
                  {t('Devotional.listenBenefit')}
                </li>
                <li>
                  <NotebookPen />
                  {t('Devotional.notesBenefit')}
                </li>
              </ul>
              <StoreBadges {...stores} />
              <p>{t('Home.faq.cost.answer')}</p>
              <Link href="/#features">
                {t('Home.hero.explore')} <ArrowRight size={17} />
              </Link>
            </div>
            <div className="reader-phone">
              <Phone screen="devotional" label={t('Devotional.badge')} />
            </div>
          </div>
        </section>
        <div className="reading-gift">
          <Gift aria-hidden />
          <Link href="/gifts/start">
            {t('Home.gift.title')} <ArrowRight size={19} />
          </Link>
        </div>
      </main>
    </InnerPage>
  )
}
