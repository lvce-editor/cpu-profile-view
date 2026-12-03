import { text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { CpuProfileViewState } from '../CpuProfileViewInstance/CpuProfileViewInstance.ts'
import { formatTime } from '../FormatTime/FormatTime.ts'
import { title } from '../UiStrings/UiStrings.ts'

const headerNode: VirtualDomNode = { childCount: 2, className: 'CpuProfileHeader', type: VirtualDomElements.Header }
const titleNode: VirtualDomNode = { childCount: 1, className: 'CpuProfileTitle', type: VirtualDomElements.Div }
const summaryNode: VirtualDomNode = { childCount: 1, className: 'CpuProfileSummary', type: VirtualDomElements.Div }

export const renderHeader = (state: Readonly<CpuProfileViewState>): readonly VirtualDomNode[] => {
  const summary = `${formatTime(state.profile.duration)} total · ${state.profile.sampleCount} samples`
  return [headerNode, titleNode, text(title), summaryNode, text(summary)]
}
