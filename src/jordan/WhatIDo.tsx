import { RuledPanel } from './shared/Portfolio'
import { useTheme, type Theme } from './shared/theme'
import { HairlineDrawing } from './hairline/HairlineDrawing'
import swatchFan from './hairline/figures/swatch-fan.js?hairline'
import interfaceAssembly from './hairline/figures/interface-assembly.js?hairline'
import patchBay from './hairline/figures/patch-bay.js?hairline'
import { BrandDrawing } from './practice-art/BrandDrawing'
import { ProductDrawing } from './practice-art/ProductDrawing'
import { FieldDrawing } from './practice-art/FieldDrawing'
import { PracticeDrawing } from './practice-art/PracticeDrawing'
import { DraftingPlate } from './practice-art/DraftingPlate'
import { BrandPlate, brandProjections } from './practice-art/plates/brand'
import { ProductPlate, productProjections } from './practice-art/plates/product'
import { FieldPlate, fieldProjections } from './practice-art/plates/field'
import './what-i-do.css'

const practices = [
  {
    art: 'brand',
    plate: BrandPlate,
    projections: brandProjections,
    study: swatchFan,
    drawing: BrandDrawing,
    title: 'Brand engineering',
    description: 'I turn visual identities into websites, type systems, and reusable components.',
  },
  {
    art: 'product',
    plate: ProductPlate,
    projections: productProjections,
    study: interfaceAssembly,
    drawing: ProductDrawing,
    title: 'Product engineering',
    description: 'I design and build software, from the first working prototype to the interface people use every day.',
  },
  {
    art: 'field',
    plate: FieldPlate,
    projections: fieldProjections,
    study: patchBay,
    drawing: FieldDrawing,
    title: 'Forward-deployed engineering',
    description: 'I work alongside your team to understand the workflow, build the integration, and get it running in the field.',
  },
]

function practiceIllustration(practice: (typeof practices)[number], variant: string | null, theme: Theme) {
  if (variant === 'original') {
    return <img src={`/jordan/practices/${practice.art}-${theme}.svg`} alt="" width={320} height={260} loading="lazy" />
  }
  if (variant === 'xray') return <PracticeDrawing drawing={practice.drawing} />
  if (variant === 'mechanical') return <HairlineDrawing figure={practice.study} />
  const Plate = practice.plate
  return <DraftingPlate projections={practice.projections}><Plate /></DraftingPlate>
}

export function WhatIDo() {
  const { theme } = useTheme()
  const variant = new URLSearchParams(window.location.search).get('art')
  return <RuledPanel id="what-i-do" title="What I do">
    <ul className="jordan-practices">
      {practices.map(practice => (
        <li key={practice.art}>
          {practiceIllustration(practice, variant, theme)}
          <h3>{practice.title}</h3>
          <p>{practice.description}</p>
        </li>
      ))}
    </ul>
  </RuledPanel>
}
