// cspell:word treegrid
import { VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { CpuProfileViewState } from '../CpuProfileViewInstance/CpuProfileViewInstance.ts'
import { getVisibleRows } from '../GetVisibleRows/GetVisibleRows.ts'
import { renderHeaderCell } from '../RenderHeaderCell/RenderHeaderCell.ts'
import { renderRow } from '../RenderRow/RenderRow.ts'
import { callTree } from '../UiStrings/UiStrings.ts'

const treeGridRole = 'treegrid'
const tableNode: VirtualDomNode = {
  ariaLabel: callTree,
  childCount: 2,
  className: 'CpuProfileTable',
  role: treeGridRole,
  type: VirtualDomElements.Table,
}
const headerNode: VirtualDomNode = { childCount: 1, className: 'CpuProfileTableHeader', type: VirtualDomElements.THead }
const headerRowNode: VirtualDomNode = {
  childCount: 4,
  className: 'CpuProfileTableHeaderRow',
  type: VirtualDomElements.Tr,
}

export const renderTable = (state: Readonly<CpuProfileViewState>): readonly VirtualDomNode[] => {
  const rows = getVisibleRows(state)
  return [
    tableNode,
    headerNode,
    headerRowNode,
    ...renderHeaderCell('Self time', 'CpuProfileTimeHeaderCell'),
    ...renderHeaderCell('Total time', 'CpuProfileTimeHeaderCell'),
    ...renderHeaderCell('Function', 'CpuProfileFunctionHeaderCell'),
    ...renderHeaderCell('Location', 'CpuProfileLocationHeaderCell'),
    { childCount: rows.length, className: 'CpuProfileTableBody', type: VirtualDomElements.TBody },
    ...rows.flatMap((row) => renderRow(row, state.expandedNodeIds)),
  ]
}
