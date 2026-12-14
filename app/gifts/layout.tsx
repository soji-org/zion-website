import type { ReactNode } from 'react'
import { InnerPage } from '@/components/home/frame'
import './gifts.css'

export default function GiftLayout({ children }: { children: ReactNode }) {
  return <InnerPage variant="gifts">{children}</InnerPage>
}
