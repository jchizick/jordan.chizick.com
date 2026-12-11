import { JordanBrandMark } from './JordanBrandMark'
import { ThemeSelector } from './shared/Controls'
import { useTheme } from './shared/theme'

export function JordanHeader() {
  const { preference, setPreference } = useTheme()

  return <header className="cd-header">
    <div className="cd-header-inner cd-edge">
      <a href="#top" className="cd-brand" aria-label="Back to top"><JordanBrandMark /></a>
      <ThemeSelector value={preference} onValueChange={setPreference} label="Color theme" />
    </div>
  </header>
}
