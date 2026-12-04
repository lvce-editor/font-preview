import { mergeClassNames, text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { FontPreviewState } from '../FontPreviewState/FontPreviewState.ts'
import { stringify } from '../DomMatrix/DomMatrix.ts'

const sample = (className: string, value: string): readonly VirtualDomNode[] => [
  { childCount: 1, className: mergeClassNames('FontPreviewSample', className), type: VirtualDomElements.P },
  text(value),
]

const handleFontPreviewPointerDown = 'handleFontPreviewPointerDown'
const handleFontPreviewWheel = 'handleFontPreviewWheel'
const fontFaceNode: VirtualDomNode = { childCount: 1, type: VirtualDomElements.Style }

const getFontFaceCss = (url: string): string => {
  return `@font-face { font-family: "Lvce Font Preview"; src: url(${JSON.stringify(url)}); }`
}

export const render = (state: Readonly<FontPreviewState>): readonly VirtualDomNode[] => {
  const { domMatrix, pointerDown, url } = state
  const className = pointerDown ? 'FontPreview FontPreviewDragging' : 'FontPreview'
  const samples = [
    sample('FontPreviewSampleLarge', 'The quick brown fox jumps over the lazy dog.'),
    sample('FontPreviewSampleMedium', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
    sample('FontPreviewSampleMedium', 'abcdefghijklmnopqrstuvwxyz'),
    sample('FontPreviewSampleSmall', '0123456789 !@#$%^&*()[]{}'),
  ]
  return [
    {
      childCount: 2,
      className,
      onPointerDown: handleFontPreviewPointerDown,
      onWheel: handleFontPreviewWheel,
      type: VirtualDomElements.Div,
    },
    fontFaceNode,
    text(getFontFaceCss(url)),
    {
      childCount: samples.length,
      className: 'FontPreviewContent',
      // The transform changes continuously as the user zooms or drags the font sample.
      // eslint-disable-next-line virtual-dom/no-inline-style
      style: `transform: ${stringify(domMatrix)}`,
      type: VirtualDomElements.Div,
    },
    ...samples.flat(),
  ]
}
