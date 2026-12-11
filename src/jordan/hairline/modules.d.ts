declare module '*?hairline' {
  const figure: import('./types').HairlineFigure
  export default figure
}

declare module '*?hairline-kernel' {
  const runtime: { inject(root: Document | ShadowRoot): void }
  export default runtime
}
