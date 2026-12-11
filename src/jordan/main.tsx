import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { JordanPhoto } from './JordanPhoto'
import SampleTestimonials from './shared/Testimonials'
import { SectionNavigator } from './shared/DataDocs'
import { ContactGrid, ProfileCover, RuledPanel } from './shared/Portfolio'
import { TorontoTime } from './shared/TorontoTime'
import { useTheme } from './shared/theme'
import { AxonometricWordmark } from './AxonometricWordmark'
import { GitHubContributions } from './GitHubContributions'
import { githubProfile } from './github'
import { socialLinks } from './social-links'
import { Intro } from './Intro'
import { JordanMetadataFooter } from './JordanMetadataFooter'
import { JordanHeader } from './JordanHeader'
import { Projects } from './Projects'
import { Questions } from './Questions'
import { WhatIDo } from './WhatIDo'
import './shared/fonts.css'
import './shared/tokens.css'
import './shared/site-shell.css'
import './axonometric-cover.css'
import './contact-intro.css'
import './projects.css'
import './testimonials.css'
import './closing.css'

const email = 'jordan@chizick.com'
const studioName = 'Jordan Chizick'
const studioTagline = 'Independent design & engineering studio'
const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'what-i-do', label: 'What I do' },
  { id: 'get-in-touch', label: 'Get in touch' },
]

function JordanPortrait() {
  const { theme } = useTheme()
  if (theme === 'dark') return <JordanPhoto alt={studioName} />
  return <img src="/jordan/portraits/jordan-hairline.webp" alt={studioName} width={152} height={152} />
}

function JordanContact() {
  return <ContactGrid
    id="contact"
    label="Contact"
    items={[
      { label: 'Location', icon: 'location', value: 'Toronto, Canada' },
      { label: 'Email', icon: 'email', value: email, href: `mailto:${email}`, copyValue: email },
      { label: 'Phone', icon: 'phone', value: '+1 647 632 9799', href: 'tel:+16476329799' },
    ]}
    secondary={{
      artwork: null,
      items: [
        { label: 'Local time', icon: 'time', value: <TorontoTime /> },
        { label: 'Availability', icon: 'available', value: 'Open to opportunities' },
      ],
    }}
    links={[
      { label: 'GitHub', icon: 'github', href: githubProfile },
      ...socialLinks,
    ]}
  />
}

function JordanPage() {
  useLayoutEffect(() => {
    const fragment = window.location.hash
    if (!fragment) return
    const target = document.getElementById(fragment.slice(1))
    if (!target) return
    target.scrollIntoView({ block: 'start' })
    if (document.fonts.status === 'loaded') return

    // Font metrics can change the last reachable scroll position on narrow screens.
    const pending = new AbortController()
    const cancel = () => pending.abort()
    for (const event of ['pointerdown', 'wheel', 'keydown', 'hashchange']) {
      window.addEventListener(event, cancel, { passive: true, signal: pending.signal })
    }
    void document.fonts.ready.then(() => {
      if (!pending.signal.aborted && window.location.hash === fragment) target.scrollIntoView({ block: 'start' })
      cancel()
    })
    return cancel
  }, [])

  return <div className="cd-gallery" id="top" tabIndex={-1}>
    <a className="cd-skip" href="#main">Skip to main content</a>
    <JordanHeader />
    <main id="main" tabIndex={-1}>
      <div className="cd-opening jordan-sections">
        <div className="jordan-hero">
          <ProfileCover
            name={studioName}
            tagline={studioTagline}
            avatar={<JordanPortrait />}
            mark={<AxonometricWordmark />}
            markLayout="banner"
            fullBleed
          />
        </div>
        <JordanContact />
        <section id="contributions" aria-label="GitHub activity">
          <GitHubContributions />
        </section>
        <div className="jordan-section-divider" aria-hidden="true" />
        <Intro />
        <div className="jordan-section-divider" aria-hidden="true" />
      </div>
      <div className="cd-page-grid jordan-page-grid">
        <aside className="cd-side-nav jordan-section-rail">
          <SectionNavigator label="Section index" sections={sections} />
        </aside>
        <div className="cd-article jordan-sections">
          <Projects />
          <div className="jordan-section-divider" aria-hidden="true" />
          <RuledPanel id="testimonials" title="Sample testimonials">
            <SampleTestimonials />
          </RuledPanel>
          <div className="jordan-section-divider" aria-hidden="true" />
          <WhatIDo />
          <div className="jordan-section-divider" aria-hidden="true" />
          <Questions />
          <section id="get-in-touch" className="jordan-inquiry" aria-labelledby="inquiry-heading">
            <h2 id="inquiry-heading">Have a project or role in mind?</h2>
            <a href={`mailto:${email}`}>Email Jordan <span aria-hidden="true">→</span></a>
          </section>
        </div>
      </div>
    </main>
    <JordanMetadataFooter name={studioName} tagline={studioTagline} email={email} />
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><JordanPage /></StrictMode>)
