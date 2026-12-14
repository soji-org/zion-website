import Image from 'next/image'
import Link from 'next/link'
import localFont from 'next/font/local'
import { getTranslations } from 'next-intl/server'
import { ArrowUpRight, ArrowDownToLine, Plus, Radio } from 'lucide-react'

import { getStoreLinks } from '@/lib/store-links'
import { createPageMetadata } from '@/lib/seo'
import { LanguageSwitcher } from '@/components/language-switcher'
import {
  DesignPicker,
  FeatureTour,
  Menu,
  Phone,
  SermonPlayer,
  WorshipGallery,
} from '@/components/home/preview'
import { StoreBadges } from '@/components/home/store-badges'
import { Week } from '@/components/home/week'
import { Day } from '@/components/home/day'

const general = localFont({
  src: './fonts/GeneralSans-Variable.woff2',
  weight: '200 700',
  variable: '--general',
  preload: false,
})
const serif = localFont({ src: './fonts/InstrumentSerif-Regular.ttf', variable: '--serif', preload: false })
const archivo = localFont({
  src: './fonts/Archivo.woff2',
  weight: '100 900',
  variable: '--archivo',
  preload: false,
})

type Props = { searchParams: { design?: string } }

function designFor(name?: string) {
  if (process.env.NODE_ENV === 'production') return 'day'
  return name === 'minimal' || name === 'people' || name === 'dark' ? name : 'day'
}

export async function generateMetadata({ searchParams }: Props) {
  const t = await getTranslations('Home.hero')
  const design = designFor(searchParams.design)
  if (design === 'day') {
    const day = await getTranslations('Day')
    return createPageMetadata({
      title: 'NSPPD — ' + day('morning.title'),
      description: t('body'),
      image: '/home/day/share.jpg',
    })
  }
  const title =
    design === 'dark'
      ? t('dark')
      : design === 'minimal'
        ? [t('first'), t('second')].join(' ')
        : [t('one'), t('two')].join(' ')
  return createPageMetadata({
    title: 'NSPPD — ' + title,
    description: t(design === 'people' ? 'family' : 'body'),
    image: '/home/share-' + design + '.jpg',
    noIndex: Boolean(searchParams.design),
    keywords: ['Streams of Joy app', 'NSPPD live prayer', 'Pastor Jerry Eze sermons'],
  })
}

export default async function HomePage({ searchParams }: Props) {
  const design = designFor(searchParams.design)
  const [common, home, stores] = await Promise.all([
    getTranslations('Common'),
    getTranslations('Home'),
    getStoreLinks(),
  ])
  if (design === 'day') return <Day {...stores} />
  const brand = (
    <a className="soj-brand" href="#top" aria-label={common('streamsHome')}>
      <span aria-hidden className="soj-mark" />
      {design === 'minimal' ? 'Streams of Joy' : 'NSPPD'}
    </a>
  )

  const schedule = (
    <a className="soj-live" href="#live">
      <Radio size={18} /> NSPPD Live <span /> {home('hero.schedule')}
    </a>
  )
  const badges = <StoreBadges {...stores} />
  const artwork = design === 'dark' ? 'envelope' : design === 'people' ? 'assembly' : 'together'

  return (
    <div
      id="top"
      data-design={design}
      className={`soj ${general.variable} ${serif.variable} ${archivo.variable}`}
    >
      {searchParams.design && <DesignPicker current={design} />}
      <div className="soj-opening">
        <header className="soj-wrap soj-header">
          {brand}
          <Menu />
          <div className="soj-actions">
            <LanguageSwitcher className="soj-language" />
            <a className="soj-button" href="#download">
              {home('nav.download')}
              {design === 'people' ? <ArrowUpRight size={20} /> : <ArrowDownToLine size={16} />}
            </a>
          </div>
        </header>

        {design === 'dark' && (
          <section className="night-hero">
            <Image src="/home/tide.webp" alt="" className="night-art" fill unoptimized priority />
            <div className="soj-intro">
              <h1>{home('hero.dark')}</h1>
              <p>{home('hero.body')}</p>
              {badges}
            </div>
            <div className="night-phones">
              <Phone screen="sermon" label={home('sermons.label')} priority />
              <Phone screen="home" label={home('live.label')} priority />
              <Phone screen="guide" label={home('week.guide.title')} priority />
            </div>
          </section>
        )}

        {design === 'minimal' && (
          <section className="studio-hero soj-wrap">
            <div className="soj-intro">
              <h1>
                {home('hero.first')} <span>{home('hero.second')}</span>
              </h1>
              <p>{home('hero.body')}</p>
              {badges}
            </div>
            <div className="studio-hand">
              <Image src="/home/studio.webp" alt="" width={1254} height={1254} unoptimized priority />
              <Phone screen="home" label={home('live.label')} priority />
            </div>
          </section>
        )}

        {design === 'people' && (
          <section className="people-hero soj-wrap">
            <WorshipGallery />
            <div className="soj-intro">
              {schedule}
              <h1>
                {home('hero.one')} <span>{home('hero.two')}</span>
              </h1>
              <p>{home('hero.family')}</p>
              {badges}
            </div>
          </section>
        )}
      </div>

      <main>
        <section className="soj-listen">
          <div className="soj-wrap">
            {design !== 'people' && schedule}
            <SermonPlayer showLabel={design === 'people'} />
          </div>
        </section>
        <FeatureTour
          key={design}
          initial={design === 'people' ? 'sermons' : design === 'minimal' ? 'devotionals' : 'prayer'}
        />

        <Week />

        <section id="gift" className="soj-gift">
          <div className="soj-wrap">
            <div>
              <h2>{home('gift.title')}</h2>
              <p>{home('gift.body')}</p>
              <Link className="soj-button" href="/gifts/start">
                {home('nav.gift')} <ArrowUpRight size={19} />
              </Link>
            </div>
            <Image src={`/home/${artwork}.webp`} alt="" width={920} height={920} unoptimized />
          </div>
        </section>

        <section id="faq" className="soj-wrap soj-faq">
          <h2>{home('faq.title')}</h2>
          <div>
            {['cost', 'time', 'language', 'community'].map((item) => (
              <details key={item}>
                <summary>
                  {home(`faq.${item}.question`)} <Plus aria-hidden />
                </summary>
                <p>{home(`faq.${item}.answer`)}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="download" className="soj-download">
          <h2>{home('closing')}</h2>
          {badges}
        </section>
      </main>

      <footer className="soj-wrap soj-footer">
        {brand}
        <div>
          <a href="https://streamsofjoy.org">{home('nav.church')} ↗</a>
          <a href="mailto:support@streamsofjoy.com">{home('footer.contact')}</a>
          <Link href="/privacy">{home('footer.privacy')}</Link>
          <Link href="/terms">{home('footer.terms')}</Link>
          <Link href="/user/request-deletion">{home('footer.accountDeletion')}</Link>
        </div>
        <small>© {new Date().getFullYear()} Consonant Technologies Ltd.</small>
      </footer>
    </div>
  )
}
