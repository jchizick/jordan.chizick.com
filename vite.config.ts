import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

// The standalone studies and these modules share the Hairline Create kernel
// from lucasmarkes/hairline@034f4bf9902c6adcf3cf39d82f85e6010cb4e094.
function hairlineModules(): Plugin {
  const license = readFileSync(new URL('./src/jordan/hairline/vendor/LICENSE', import.meta.url), 'utf8')
  return {
    name: 'hairline-study-modules',
    enforce: 'pre',
    transform(source, id) {
      const [file, query] = id.split('?')
      if (!query) return
      const flags = new URLSearchParams(query)
      if (flags.has('hairline-kernel') && file.endsWith('/hairline/vendor/kernel.js')) {
        return `${source}\nexport default HL;\n`
      }
      if (flags.has('hairline') && file.includes('/jordan/hairline/figures/') && file.endsWith('.js')) {
        return [
          'import HL from "../vendor/kernel.js?hairline-kernel";',
          'let registeredFigure;',
          'function hairline(figure) { registeredFigure = figure; }',
          source,
          'export { registeredFigure as default };',
        ].join('\n')
      }
    },
    renderChunk: {
      order: 'post',
      handler(code, chunk) {
        if (chunk.moduleIds.some(id => id.endsWith('/vendor/kernel.js?hairline-kernel'))) {
          return { code: `${code}\n/*! @license\n${license}\n*/`, map: null }
        }
      },
    },
  }
}

export default defineConfig({
  appType: 'mpa',
  plugins: [hairlineModules()],
  build: {
    rollupOptions: {
      input: {
        jordan: fileURLToPath(new URL('./index.html', import.meta.url)),
        fieldProtocol: fileURLToPath(new URL('./projects/field-protocol/index.html', import.meta.url)),
        brawlerTerminal: fileURLToPath(new URL('./projects/brawler-terminal/index.html', import.meta.url)),
        designIndex: fileURLToPath(new URL('./projects/design-index/index.html', import.meta.url)),
        syntheticFoundry: fileURLToPath(new URL('./projects/synthetic-foundry/index.html', import.meta.url)),
        danielsMassageTherapy: fileURLToPath(new URL('./projects/daniels-massage-therapy/index.html', import.meta.url)),
        hairline: fileURLToPath(new URL('./hairline/index.html', import.meta.url)),
        illustrationComparison: fileURLToPath(new URL('./what-i-do/compare/index.html', import.meta.url)),
        fieldnotesRedirect: fileURLToPath(new URL('./projects/fieldnotes/index.html', import.meta.url)),
        legacyJordan: fileURLToPath(new URL('./jordan/index.html', import.meta.url)),
        legacyFieldProtocol: fileURLToPath(new URL('./jordan/projects/field-protocol/index.html', import.meta.url)),
        legacyBrawlerTerminal: fileURLToPath(new URL('./jordan/projects/brawler-terminal/index.html', import.meta.url)),
        legacyDesignIndex: fileURLToPath(new URL('./jordan/projects/design-index/index.html', import.meta.url)),
        legacySyntheticFoundry: fileURLToPath(new URL('./jordan/projects/synthetic-foundry/index.html', import.meta.url)),
        legacyDanielsMassageTherapy: fileURLToPath(new URL('./jordan/projects/daniels-massage-therapy/index.html', import.meta.url)),
        legacyHairline: fileURLToPath(new URL('./jordan/hairline/index.html', import.meta.url)),
        legacyFieldnotes: fileURLToPath(new URL('./jordan/projects/fieldnotes/index.html', import.meta.url)),
      },
    },
  },
})
