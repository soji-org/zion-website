import { useTranslations } from 'next-intl'

export function StoreBadges({ ios, android }: { ios: string; android: string }) {
  const t = useTranslations('Home.hero')
  return (
    <div className="soj-stores">
      <a href={ios}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17 12.6c0-2.1 1.6-3.8 3.4-4.7a5.7 5.7 0 0 0-4.7-2.5c-1.9-.2-3.7 1.1-4.6 1.1s-2.4-1.1-4-1C3.7 5.6 1.4 8.7 1.4 13c0 4.2 3.3 10.8 6.2 10.7 1.4 0 2-1 4-1 1.8 0 2.5 1 4.1 1 2.4-.1 4.6-4.4 5.1-6.1-2.4-1.1-3.8-2.6-3.8-5zM15.7 0c.1 3.1-2.1 5.5-5 5.3C10.5 2.8 13 0 15.7 0z" />
        </svg>
        <span>
          <small>{t('apple')}</small>App Store
        </span>
      </a>
      <a href={android}>
        <svg viewBox="0 0 26 28" aria-hidden>
          <path fill="#40bffb" d="M1 1c-.5.5-.7 1.1-.7 2v22c0 .9.2 1.5.7 2l13.1-13Z" />
          <path fill="#36cb79" d="M1 1C1.7.3 2.5.4 3.8 1l16 9-5.7 4.2Z" />
          <path fill="#ff444e" d="M1 27c.7.7 1.5.6 2.8 0l16-9-5.7-4.2Z" />
          <path fill="#ffcd43" d="m14 14 4.8-4.7 5.3 3q2.6 1.7 0 3.4l-5.3 3Z" />
        </svg>
        <span>
          <small>{t('google')}</small>Google Play
        </span>
      </a>
    </div>
  )
}
