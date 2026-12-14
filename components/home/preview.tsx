'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenText,
  Clock,
  Headphones,
  Heart,
  Menu as MenuIcon,
  Pause,
  Play,
  Radio,
  Timer,
  X,
} from 'lucide-react'

export function Menu({ home = true, download = '#download' }: { home?: boolean; download?: string }) {
  const [open, setOpen] = useState(false)
  const t = useTranslations()
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <nav
      className="soj-nav"
      aria-label={t('Common.mainNavigation')}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <button
        ref={toggle}
        aria-label={t('Common.mainNavigation')}
        aria-expanded={open}
        aria-controls="home-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <MenuIcon />}
      </button>
      <div id="home-nav" data-open={open} onClick={() => setOpen(false)}>
        <a href={home ? '#features' : '/#features'}>{t('Home.nav.features')}</a>
        <Link href="/devotional">{t('Home.nav.today')}</Link>
        <a href={home ? '#gift' : '/gifts/start'}>{t('Home.nav.gift')}</a>
        <a href={home ? '#faq' : '/#faq'}>{t('Home.nav.faq')}</a>
        <a className="soj-mobile-download" href={download}>
          {t('Home.nav.download')}
        </a>
      </div>
    </nav>
  )
}

export function Phone({
  screen,
  label,
  priority = false,
}: {
  screen: string
  label: string
  priority?: boolean
}) {
  const locale = useLocale()
  return (
    <div className="soj-phone">
      <div>
        <Image
          src={`/home/${locale}/${screen}.webp`}
          alt={label}
          priority={priority}
          unoptimized
          width={804}
          height={1748}
        />
      </div>
    </div>
  )
}

const bars = [
  6, 12, 8, 19, 14, 24, 10, 15, 7, 11, 17, 22, 12, 18, 9, 13, 6, 9, 19, 12, 23, 16, 8, 14, 20, 11, 8, 14, 6,
  9, 13, 7,
]

export function SermonPlayer({ showLabel = false }: { showLabel?: boolean }) {
  const t = useTranslations('Home.hero')
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const player = audio.current
    return () => player?.pause()
  }, [])

  function togglePlayback() {
    const player = audio.current
    if (!player) return
    if (player.paused) {
      setFailed(false)
      player.play().catch(() => setFailed(true))
    } else {
      player.pause()
    }
  }

  return (
    <>
      {showLabel && (
        <button onClick={togglePlayback}>
          {t(playing ? 'pause' : 'listen')} {playing ? <Pause /> : <Play />}
        </button>
      )}
      <div className="soj-player">
        <audio
          ref={audio}
          src="/home/the-god-that-sees-me.mp3"
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setProgress(0)}
          onTimeUpdate={({ currentTarget: a }) => setProgress(a.currentTime / a.duration || 0)}
        />
        <button
          aria-label={`${t(playing ? 'pause' : 'play')} — The God That Sees Me`}
          onClick={togglePlayback}
        >
          <Image src="/home/pastor.webp" width={56} height={56} alt="" unoptimized />
          <span>
            <strong lang="en">The God That Sees Me</strong>
            Pastor Jerry Eze
          </span>
          <span className="soj-play">
            {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </span>
          <span aria-hidden className="soj-wave">
            {bars.concat(bars).map((height, i) => (
              <i
                key={i}
                style={{ height: height * 4 + '%', opacity: i / (2 * bars.length) <= progress ? 1 : 0.44 }}
              />
            ))}
          </span>
        </button>
        {failed && <a href="/home/the-god-that-sees-me.mp3">{t('play')} ↗</a>}
        <span lang="en" className="sr-only">
          Tell your neighbour, everything God is doing for you is a privilege. If you understand that, can
          you thunder a louder amen?
        </span>
      </div>
    </>
  )
}

// 7 AM in Lagos is 06:00 UTC year-round. Convert only for display, so a
// visitor's local day and daylight saving offset come from the actual date.
export function NextPrayer() {
  const locale = useLocale()
  const t = useTranslations('Home.live')
  const [start, setStart] = useState<Date>()

  useEffect(() => {
    let timer: number
    function update() {
      const now = new Date()
      const next = new Date(now)
      next.setUTCHours(6, 0, 0, 0)
      while (next <= now || next.getUTCDay() === 0 || next.getUTCDay() === 6) {
        next.setUTCDate(next.getUTCDate() + 1)
      }
      setStart(next)
      timer = window.setTimeout(update, next.getTime() - now.getTime() + 1000)
    }
    update()
    return () => window.clearTimeout(timer)
  }, [])

  if (!start) return null
  return (
    <div className="soj-next">
      <Clock size={18} />
      {t('next')}
      <time dateTime={start.toISOString()}>
        {start.toLocaleString(locale, {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          hour: 'numeric',
          minute: '2-digit',
          timeZoneName: 'short',
        })}
      </time>
    </div>
  )
}

const features = [
  { id: 'prayer', icon: Heart, screen: 'hub' },
  { id: 'live', icon: Radio, screen: 'home' },
  { id: 'devotionals', icon: BookOpenText, screen: 'devotional' },
  { id: 'focus', icon: Timer, screen: 'prayer' },
  { id: 'sermons', icon: Headphones, screen: 'sermon' },
  { id: 'study', icon: BookOpen, screen: 'bible' },
]

export function FeatureTour({ initial }: { initial: 'prayer' | 'sermons' | 'devotionals' }) {
  const t = useTranslations('Home')
  const [index, setIndex] = useState(() => features.findIndex((f) => f.id === initial))
  const { id, screen } = features[index]
  const previous = features[(index + features.length - 1) % features.length]
  const next = features[(index + 1) % features.length]

  useEffect(() => {
    function followHash() {
      const next = features.findIndex((f) => f.id === location.hash.slice(1))
      if (next !== -1) setIndex(next)
    }
    followHash()
    window.addEventListener('hashchange', followHash)
    return () => window.removeEventListener('hashchange', followHash)
  }, [])

  return (
    <section id="features" className="soj-tour soj-wrap" aria-labelledby="tour-heading">
      <h2 id="tour-heading">{t('hero.explore')}</h2>
      <div className="soj-options">
        {features.map(({ id: item, icon: Icon }) => (
          <a id={item} key={item} href={`#${item}`} aria-current={item === id ? 'true' : undefined}>
            <Icon strokeWidth={1.7} /> {t(`${item}.label`)}
          </a>
        ))}
      </div>
      <div className="soj-feature">
        <div className="soj-scene" data-feature={id}>
          <Phone key={id} screen={screen} label={t(`${id}.label`)} />
        </div>
        <div>
          <div aria-live="polite" aria-atomic="true" className="soj-description">
            <span>{t(`${id}.label`)}</span>
            <h3>{t(`${id}.title`)}</h3>
            <p>{t(`${id}.body`)}</p>
            {id === 'live' && <NextPrayer />}
            {id === 'live' ? (
              <a href="https://www.youtube.com/@PastorJerryEze/streams">
                {t('watch')} <ArrowUpRight />
              </a>
            ) : id === 'devotionals' ? (
              <Link href="/devotional">
                {t('nav.today')} <ArrowRight />
              </Link>
            ) : (
              <a href="#download">
                {t('nav.download')} <ArrowRight />
              </a>
            )}
          </div>
          <div className="soj-arrows">
            <a aria-label={t('prev')} href={`#${previous.id}`}>
              <ArrowLeft />
            </a>
            <a aria-label={t('next')} href={`#${next.id}`}>
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const worshipPhotos = ['worship', 'praise', 'assembly']

export function WorshipGallery() {
  const [index, setIndex] = useState(0)
  const t = useTranslations('Home.hero')
  const count = worshipPhotos.length
  return (
    <>
      <div className="people-photo">
        <Image key={index} src={`/home/${worshipPhotos[index]}.webp`} alt="" fill unoptimized priority />
      </div>
      <div className="people-gallery">
        <span aria-live="polite">
          0{index + 1} <i /> 0{count}
        </span>
        <button aria-label={t('prevPhoto')} onClick={() => setIndex((index + count - 1) % count)}>
          <ArrowLeft />
        </button>
        <button aria-label={t('nextPhoto')} onClick={() => setIndex((index + 1) % count)}>
          <ArrowRight />
        </button>
      </div>
    </>
  )
}

export function DesignPicker({ current }: { current: string }) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null
  return (
    <nav aria-label="Design preview" className="design-picker" lang="en">
      {['dark', 'minimal', 'people'].map((option, i) => (
        <Link
          key={option}
          href={`/?design=${option}`}
          aria-current={current === option ? 'page' : undefined}
        >
          <span>0{i + 1}</span> {option}
        </Link>
      ))}
      <button aria-label="Hide design picker" onClick={() => setVisible(false)}>
        <X size={16} />
      </button>
    </nav>
  )
}
