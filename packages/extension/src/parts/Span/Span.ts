import { text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'

export const span = (className: string, value: string): readonly VirtualDomNode[] => {
  return [{ childCount: 1, className, type: VirtualDomElements.Span }, text(value)]
}
