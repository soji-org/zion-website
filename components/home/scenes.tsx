'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import {
  RotateCcw,
  Sunrise,
  Sun,
  MoonStar,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  Check,
  Copy,
} from 'lucide-react'
import { SermonPlayer } from './preview'

const times = [
  { id: 'morning', icon: Sunrise },
  { id: 'afternoon', icon: Sun },
  { id: 'evening', icon: MoonStar },
] as const

export function DayScenes({ children }: { children: ReactNode }) {
  const t = useTranslations('Day')
  const [scene, setScene] = useState<(typeof times)[number]['id']>('morning')
  return (
    <section className="day-cover" data-time={scene}>
      <div className="day-art" aria-hidden>
        {times.map(({ id }) => (
          <div className={`day-sky ${id}`} key={id} data-active={scene === id}>
            <Image
              src={`/home/day/${id}.webp`}
              width={1774}
              height={887}
              alt=""
              priority={id === 'morning'}
              unoptimized
            />
          </div>
        ))}
      </div>
      {children}
      <div className="day-intro">
        <div className="day-times" role="group" aria-label={t('period')}>
          {times.map(({ id, icon: Icon }) => (
            <button key={id} aria-pressed={scene === id} onClick={() => setScene(id)}>
              <Icon size={20} strokeWidth={1.8} />
              {t(id + '.label')}
            </button>
          ))}
        </div>
        <div className="day-story" key={scene}>
          <h1>{t(scene + '.title')}</h1>
          {scene === 'morning' ? (
            <Prayer />
          ) : scene === 'afternoon' ? (
            <>
              <p>{t('afternoon.body')}</p>
              <SermonPlayer />
            </>
          ) : (
            <Declaration />
          )}
        </div>
      </div>
    </section>
  )
}

function Prayer() {
  const t = useTranslations('Day')
  const audio = useRef<HTMLAudioElement>(null)
  const [running, setRunning] = useState(false)
  const [sound, setSound] = useState(false)
  const [remaining, setRemaining] = useState(60000)
  const [active, setActive] = useState(false)
  const end = useRef(0)
  const seconds = Math.ceil(remaining / 1000)
  function start() {
    end.current = Date.now() + (remaining || 60000)
    if (!remaining) setRemaining(60000)
    setActive(true)
    setRunning(true)
  }
  useEffect(() => {
    if (!running) return
    const tick = window.setInterval(() => {
      const left = Math.max(0, end.current - Date.now())
      setRemaining(left)
      if (!left) {
        setRunning(false)
        setSound(false)
      }
    }, 200)
    return () => window.clearInterval(tick)
  }, [running])
  useEffect(() => {
    const player = audio.current
    if (!player) return
    if (sound && running) player.play().catch(() => setSound(false))
    return () => player.pause()
  }, [sound, running])
  return (
    <>
      <audio ref={audio} src="/home/day/ocean.m4a" preload="none" loop />
      <p aria-live="polite">
        {!active
          ? t('morning.body')
          : !seconds
            ? t('amen')
            : t(seconds > 40 ? 'thanks' : seconds > 20 ? 'ask' : 'trust')}
      </p>
      <div className="day-pray">
        <button
          className="day-button"
          aria-label={active ? t(running ? 'pause' : seconds ? 'resume' : 'repeat') : undefined}
          onClick={() => (running ? setRunning(false) : start())}
        >
          {running ? (
            <Pause size={17} fill="currentColor" />
          ) : active && !seconds ? (
            <RotateCcw size={18} />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
          {!active ? (
            t('begin')
          ) : !seconds ? (
            t('repeat')
          ) : (
            <span role="timer">{seconds === 60 ? '1:00' : '0:' + String(seconds).padStart(2, '0')}</span>
          )}
        </button>
        {active && (
          <>
            {seconds > 0 && (
              <button
                className="day-control"
                title={t('waves')}
                aria-label={t('waves')}
                aria-pressed={sound}
                onClick={() => setSound(!sound)}
              >
                {sound ? <Volume2 /> : <VolumeX />}
              </button>
            )}
            <button
              className="day-control"
              title={t('close')}
              aria-label={t('close')}
              onClick={() => {
                setRunning(false)
                setActive(false)
                setRemaining(60000)
                setSound(false)
              }}
            >
              <X />
            </button>
          </>
        )}
      </div>
    </>
  )
}

function Declaration() {
  const t = useTranslations('Day')
  const [copied, setCopied] = useState(false)
  const quote = useRef<HTMLParagraphElement>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(t('evening.body') + ' — ' + t('verse'))
      setCopied(true)
    } catch {
      if (quote.current) window.getSelection()?.selectAllChildren(quote.current)
    }
  }
  return (
    <>
      <p ref={quote}>
        {t('evening.body')} <small>{t('verse')}</small>
      </p>
      <button className="day-button" onClick={copy}>
        {copied ? <Check size={18} /> : <Copy size={18} />} {t(copied ? 'copied' : 'copy')}
      </button>
    </>
  )
}
