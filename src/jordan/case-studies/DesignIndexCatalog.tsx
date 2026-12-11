import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './design-index-catalog.css'

const site = 'https://design-index-ivory.vercel.app'

type Tool = readonly [slug: string, name: string, description: string]

const categories: { id: string; label: string; tools: Tool[] }[] = [
  {
    id: 'images-assets', label: 'Images & assets',
    tools: [
      ['metadata-remover', 'Metadata Remover', 'Strip supported metadata from an image and verify the cleaned copy before downloading it.'],
      ['image-to-svg', 'Image to SVG', 'Trace a raster image into vector paths and compare the result with the original.'],
      ['background-remover', 'Background Remover', 'Isolate the subject of an image on a transparent PNG.'],
      ['collage-editor', 'Collage Editor', 'Crop and arrange several photos in one composition, then export it.'],
      ['image-compressor', 'Image Compressor', 'Compare an image with its compressed version before keeping the smaller file.'],
      ['svg-to-3d', 'SVG to 3D', 'Render a filled vector shape in glass, chrome or clay and download the PNG.'],
      ['social-cropper', 'Social Cropper', 'Frame the same image for different social media formats.'],
      ['image-converter', 'Image Converter', 'Choose PNG, JPEG or WebP and set the output size for an image.'],
      ['photo-editor', 'Photo Editor', 'Edit an image in layers, using masks to control where adjustments and brushwork appear.'],
      ['qr-code-generator', 'QR Code Generator', 'Turn a URL or a line of text into a scannable graphic.'],
    ],
  },
  {
    id: 'colour', label: 'Colour',
    tools: [
      ['color-vision', 'Colour Vision Simulator', 'See how an image or palette reads in grayscale and under different colour vision simulations.'],
      ['color-harmony', 'Color Harmony Studio', 'Build a palette from colour relationships and export it for a design or codebase.'],
      ['image-palette', 'Image Palette', 'Sample colours from a photograph or illustration, then fine-tune the palette.'],
      ['palette-contrast', 'Palette & Contrast Studio', 'Test whether foreground and background colours give text sufficient contrast.'],
      ['gradient', 'Gradient Studio', 'Set the colours in a gradient and export the resulting blend.'],
      ['tailwind-shades', 'Tailwind Shade Studio', 'Generate a family of shades for use in a Tailwind theme.'],
    ],
  },
  {
    id: 'typography', label: 'Typography',
    tools: [
      ['font-compare', 'Font Compare', 'Compare letter proportions side by side and adjust a fallback font to fit.'],
      ['type-scale', 'Type Scale Studio', 'Preview heading and body sizes together, then copy the responsive scale as CSS.'],
      ['glyph-browser', 'Glyph Browser', 'Look up a Unicode symbol, inspect the character and copy it into a document.'],
    ],
  },
  {
    id: 'layout', label: 'Layout',
    tools: [
      ['bento-grid', 'Bento Grid Builder', 'Arrange cards in a responsive grid and take the layout into CSS or Tailwind.'],
      ['composition-guides', 'Composition Guides', 'Export a composition guide as an SVG or transparent PNG overlay.'],
      ['spacing-layout', 'Spacing & Layout Studio', 'Develop a spacing scale and try it in a responsive layout.'],
    ],
  },
  {
    id: 'motion', label: 'Motion',
    tools: [
      ['svg-motion', 'SVG Motion Studio', 'Animate vector artwork by revealing a stroke or moving an object along a path.'],
      ['keyframe-animation', 'Keyframe Animation Studio', 'Set keyframes for movement, scale, rotation and opacity, then export CSS or JavaScript.'],
      ['easing', 'Easing Studio', 'Adjust the timing curve, watch how the movement changes and copy the CSS.'],
    ],
  },
  {
    id: 'planning', label: 'Planning',
    tools: [
      ['user-journey', 'User Journey Mapper', 'Lay out an experience stage by stage and mark where someone encounters friction.'],
      ['flowchart-builder', 'Flowchart & User Flow Builder', 'Connect actions and decisions to describe a process, then export the flowchart.'],
      ['mind-map', 'Mind Map', 'Branch related ideas from a starting point and export the map as an image.'],
    ],
  },
]

const categoryTabs = categories.map(({ id, label, tools }) => ({
  id,
  label,
  content: <ul className="di-tool-list">
    {tools.map(([slug, name, description]) => (
      <li key={slug}>
        <a href={site + '/tools/' + slug}>
          {name}<span aria-hidden="true">↗</span>
        </a>
        <p>{description}</p>
      </li>
    ))}
  </ul>,
}))

export function DesignIndexCatalog() {
  return <>
    <CaseSection label="Features" title="Tools by design task" figure={
      <div className="di-catalog">
        <KeyboardTabs label="Tool categories" defaultValue="images-assets" items={categoryTabs} />
      </div>
    }>
      <p>Each tool has its own workspace and a direct link. Pick a category to explore what you can make, check or export.</p>
    </CaseSection>
    <CaseSection label="Resources" title="A reference worth coming back to" figure={
      <figure className="case-figure di-resource-figure">
        <ol className="di-resource-steps">
          <li>
            <span className="case-label">Filter</span>
            <div className="di-resource-preview">
              <ul className="di-filter-chips" aria-label="Selected filters">
                <li>People &amp; studios</li>
                <li>Portfolio</li>
              </ul>
              <strong className="di-resource-row">Jakub Krehel</strong>
            </div>
          </li>
          <li>
            <span className="case-label">Inspect</span>
            <div className="di-resource-preview">
              <strong className="di-resource-row">Jakub Krehel</strong>
              <div className="di-editorial-note">
                <span className="case-label">Why it’s here</span>
                <p>Krehel pairs interface projects with writing on motion and design engineering.</p>
              </div>
            </div>
          </li>
          <li>
            <span className="case-label">Save</span>
            <div className="di-resource-preview">
              <div className="di-resource-list-title case-label">Saved resources</div>
              <ul className="di-saved-list">
                <li className="di-resource-row">
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                    <path d="M2 1h10v14l-5-3.5L2 15z" />
                  </svg>
                  <strong>Jakub Krehel</strong>
                </li>
              </ul>
            </div>
            <p className="di-save-caption">Bookmarks stay in this browser.</p>
          </li>
        </ol>
        <figcaption><a href={site + '/resources'}>Browse the resource library <span aria-hidden="true">↗</span></a></figcaption>
      </figure>
    }>
      <p>The library pairs each resource with an editorial note to help readers decide whether to open it or keep it for later.</p>
    </CaseSection>
  </>
}
