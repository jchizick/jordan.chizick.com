import { JordanBrandMark } from './JordanBrandMark'
import { homeUrl, studioName } from './site'
import { ThemeSelector } from './shared/Controls'
import { useTheme } from './shared/theme'

export function JordanHeader() {
  const { preference, setPreference } = useTheme()

  return <header className="cd-header">
    <div className="cd-header-inner cd-edge">
      <a href={homeUrl} className="cd-brand" aria-label={`${studioName} home`}><JordanBrandMark /></a>
      <ThemeSelector value={preference} onValueChange={setPreference} label="Color theme" />
    </div>
  </header>
}
