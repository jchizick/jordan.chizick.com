const portraitPath = '/jordan/portraits/jordan-portrait'
const portraitSrcSet = [112, 120, 152, 224, 240, 304, 336, 360, 456]
  .map(width => `${portraitPath}-${width}.png ${width}w`)
  .join(', ')

export function JordanPhoto({
  sizes = '(min-width: 40rem) calc(9.625rem - 2px), (min-width: 24rem) calc(7.625rem - 2px), calc(7.125rem - 2px)',
  alt,
}: { sizes?: string; alt: string }) {
  return <img
    src={`${portraitPath}-152.png`}
    srcSet={portraitSrcSet}
    sizes={sizes}
    alt={alt}
    width={152}
    height={152}
  />
}
