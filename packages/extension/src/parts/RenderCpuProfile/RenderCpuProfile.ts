import { VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { CpuProfileViewState } from '../CpuProfileViewInstance/CpuProfileViewInstance.ts'
import { renderHeader } from '../RenderHeader/RenderHeader.ts'
import { renderTable } from '../RenderTable/RenderTable.ts'

const viewNode: VirtualDomNode = { childCount: 2, className: 'CpuProfileView', type: VirtualDomElements.Div }

export const render = (state: Readonly<CpuProfileViewState>): readonly VirtualDomNode[] => {
  return [viewNode, ...renderHeader(state), ...renderTable(state)]
}
