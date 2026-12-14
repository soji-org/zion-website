import type { ReactNode } from 'react'
import Link from 'next/link'
import localFont from 'next/font/local'
import { getTranslations } from 'next-intl/server'
import { ArrowDownToLine } from 'lucide-react'
import { LanguageSwitcher } from '@/components/language-switcher'
import { Menu } from './preview'
import '@/app/home.css'
import '@/app/day.css'
import './pages.css'

const display = localFont({
  src: '../../app/fonts/fraunces-latin-full-normal.woff2',
  weight: '100 900',
  variable: '--fraunces',
})
const body = localFont({
  src: '../../app/fonts/figtree-latin-wght-normal.woff2',
  weight: '300 900',
  variable: '--figtree',
})

export function SiteFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div id="top" className={`day ${body.variable} ${display.variable} ${className}`}>
      {children}
    </div>
  )
}

async function Brand({ home = false }: { home?: boolean }) {
  const t = await getTranslations()
  return (
    <a className="day-brand" href={home ? '#top' : '/'} aria-label={t('Common.streamsHome')}>
      <span className="soj-mark" aria-hidden />
      Streams of Joy
    </a>
  )
}

export async function SiteHeader({
  home = false,
  download = '/#download',
}: {
  home?: boolean
  download?: string
}) {
  const t = await getTranslations()
  return (
    <header className="day-header">
      <Brand home={home} />
      <Menu home={home} download={download} />
      <LanguageSwitcher className="soj-language" />
      <a href={download} className="day-button">
        {t('Home.nav.download')}
        <ArrowDownToLine size={17} />
      </a>
    </header>
  )
}

export async function SiteFooter({ home = false }: { home?: boolean }) {
  const t = await getTranslations()
  return (
    <footer className="day-footer">
      <Brand home={home} />
      <div>
        <a href="https://streamsofjoy.org">{t('Home.nav.church')} ↗</a>
        <a href="mailto:support@streamsofjoy.com">{t('Home.footer.contact')}</a>
        <Link href="/privacy">{t('Home.footer.privacy')}</Link>
        <Link href="/terms">{t('Home.footer.terms')}</Link>
        <Link href="/user/request-deletion">{t('Home.footer.accountDeletion')}</Link>
      </div>
      <small>© {new Date().getFullYear()} Consonant Technologies Ltd.</small>
    </footer>
  )
}

export function InnerPage({
  children,
  variant,
  download,
}: {
  children: ReactNode
  variant: string
  download?: string
}) {
  return (
    <SiteFrame className={`inner-page ${variant}`}>
      <SiteHeader download={download} />
      {children}
      <SiteFooter />
    </SiteFrame>
  )
}
