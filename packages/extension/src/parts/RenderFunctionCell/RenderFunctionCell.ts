import { VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { VisibleRow } from '../VisibleRow/VisibleRow.ts'
import { renderDisclosure } from '../RenderDisclosure/RenderDisclosure.ts'
import { span } from '../Span/Span.ts'

const indentNode: VirtualDomNode = { childCount: 0, className: 'CpuProfileIndent', type: VirtualDomElements.Span }

export const renderFunctionCell = (row: VisibleRow, expanded: boolean): readonly VirtualDomNode[] => {
  const indentation: VirtualDomNode[] = []
  for (let index = 0; index < row.depth; index++) {
    indentation.push(indentNode)
  }
  return [
    { childCount: indentation.length + 2, className: 'CpuProfileFunctionCell', type: VirtualDomElements.Td },
    ...indentation,
    ...renderDisclosure(row.node, expanded),
    ...span('CpuProfileFunctionName', row.node.functionName),
  ]
}
