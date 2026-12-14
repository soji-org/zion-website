import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { ArrowUpRight, Plus } from 'lucide-react'
import { FeatureTour, NextPrayer } from './preview'
import { StoreBadges } from './store-badges'
import { Week } from './week'
import { DayScenes } from './scenes'

import { SiteFrame, SiteHeader, SiteFooter } from './frame'

export async function Day(stores: { ios: string; android: string }) {
  const t = await getTranslations()
  return (
    <SiteFrame>
      <DayScenes>
        <SiteHeader home download="#download" />
      </DayScenes>
      <main>
        <div className="day-live">
          <NextPrayer />
          <a href="https://www.youtube.com/@PastorJerryEze/streams">
            {t('Day.replay')} <ArrowUpRight aria-hidden size={18} />
          </a>
        </div>
        <FeatureTour initial="devotionals" />
        <Week />
        <section id="gift" className="day-gift">
          <div className="day-width">
            <div>
              <h2>{t('Home.gift.title')}</h2>
              <p>{t('Home.gift.body')}</p>
              <Link className="day-button" href="/gifts/start">
                {t('Home.nav.gift')}
                <ArrowUpRight size={19} />
              </Link>
            </div>
            <div className="day-post" aria-hidden>
              <div>
                <span className="soj-mark" />
                <strong>{t('Home.closing')}</strong>
                <em>Streams of Joy</em>
              </div>
            </div>
          </div>
        </section>
        <section className="day-width day-faq" id="faq">
          <h2>{t('Home.faq.title')}</h2>
          <div>
            {['welcome', 'cost', 'time', 'language', 'community'].map((key) => (
              <details key={key}>
                <summary>
                  {t(`Home.faq.${key}.question`)} <Plus aria-hidden />
                </summary>
                <p>{t(`Home.faq.${key}.answer`)}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="download" className="day-end">
          <h2>{t('Day.download')}</h2>
          <StoreBadges {...stores} />
        </section>
      </main>
      <SiteFooter home />
    </SiteFrame>
  )
}
