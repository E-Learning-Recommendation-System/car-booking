'use client'

/**
 * WALink — a WhatsApp anchor that saves the enquiry to the admin panel
 * on every click (fire-and-forget), then opens WhatsApp.
 *
 * Drop-in replacement for <a href={waUrl} target="_blank"> buttons.
 * All existing className / style props are forwarded unchanged.
 */

import { saveEnquiry } from '@/lib/save-enquiry'

interface WALinkProps {
  href: string
  subject?: string
  source?: string
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  target?: string
  rel?: string
}

export default function WALink({
  href,
  subject,
  source = 'Website',
  children,
  className,
  style,
  target = '_blank',
  rel = 'noopener noreferrer',
}: WALinkProps) {
  const handleClick = () => {
    const pageTitle = typeof document !== 'undefined' ? document.title : source
    saveEnquiry({
      name: 'Website Visitor',
      phone: '',
      subject: subject || `WhatsApp Enquiry — ${pageTitle}`,
      message: `Clicked WhatsApp button on: ${pageTitle}`,
    })
  }

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={className}
      style={style}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}
