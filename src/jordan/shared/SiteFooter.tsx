import type { ReactNode } from 'react'
import { FooterWordmark, type FooterWordmarkProps } from './FooterWordmark'

interface SiteFooterProps extends Pick<FooterWordmarkProps, 'artwork' | 'label'> {
  children?: ReactNode
  metadata?: ReactNode
}

export function SiteFooter({ children, metadata, artwork, label }: SiteFooterProps) {
  return <footer id="site-footer" className="cd-footer">
    {metadata}
    {children && <nav className="cd-footer-links" aria-label="Footer links">{children}</nav>}
    <FooterWordmark artwork={artwork} label={label} />
    <div className="cd-footer-bottom">
      <a href="#top" className="cd-back-to-top" aria-label="Back to top" title="Back to top">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
        </svg>
      </a>
    </div>
  </footer>
}
