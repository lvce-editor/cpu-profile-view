import { text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { CpuProfileNode } from '../CpuProfile/CpuProfile.ts'

const placeholder: VirtualDomNode = {
  childCount: 0,
  className: 'CpuProfileDisclosurePlaceholder',
  type: VirtualDomElements.Span,
}
const handleClick = 'handleClick'

export const renderDisclosure = (node: CpuProfileNode, expanded: boolean): readonly VirtualDomNode[] => {
  if (node.children.length === 0) {
    return [placeholder]
  }
  return [
    {
      ariaExpanded: expanded ? 'true' : 'false',
      ariaLabel: `${expanded ? 'Collapse' : 'Expand'} ${node.functionName}`,
      childCount: 1,
      className: 'CpuProfileDisclosure',
      name: `toggle:${node.id}`,
      onClick: handleClick,
      type: VirtualDomElements.Button,
    },
    text(expanded ? '▾' : '▸'),
  ]
}
