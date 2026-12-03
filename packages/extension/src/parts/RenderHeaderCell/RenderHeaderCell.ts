import { text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'

export const renderHeaderCell = (label: string, className: string): readonly VirtualDomNode[] => {
  return [{ childCount: 1, className, type: VirtualDomElements.Th }, text(label)]
}
