export interface HairlineFigure {
  readonly name: string
  readonly means: string
  readonly range: readonly [number, number, number]
  mount(
    elements: { stage: HTMLElement; svg: SVGGElement; read: { textContent: string | null } },
    value: number,
  ): {
    set(value: number): void
    destroy(): void
  }
}
