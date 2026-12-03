import { text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { VisibleRow } from '../VisibleRow/VisibleRow.ts'
import { renderFunctionCell } from '../RenderFunctionCell/RenderFunctionCell.ts'
import { renderTimeCell } from '../RenderTimeCell/RenderTimeCell.ts'

const locationNode: VirtualDomNode = { childCount: 1, className: 'CpuProfileLocationCell', type: VirtualDomElements.Td }

export const renderRow = (row: VisibleRow, expandedNodeIds: ReadonlySet<number>): readonly VirtualDomNode[] => {
  const { node } = row
  return [
    { childCount: 4, className: 'CpuProfileTableRow', name: `node:${node.id}`, type: VirtualDomElements.Tr },
    ...renderTimeCell('CpuProfileSelfTimeCell', node.selfTime, node.selfPercentage),
    ...renderTimeCell('CpuProfileTotalTimeCell', node.totalTime, node.totalPercentage),
    ...renderFunctionCell(row, expandedNodeIds.has(node.id)),
    locationNode,
    text(node.location),
  ]
}
