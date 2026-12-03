import { VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { formatPercentage, formatTime } from '../FormatTime/FormatTime.ts'
import { span } from '../Span/Span.ts'

export const renderTimeCell = (className: string, time: number, percentage: number): readonly VirtualDomNode[] => {
  return [
    { childCount: 2, className, type: VirtualDomElements.Td },
    ...span('CpuProfileTime', formatTime(time)),
    ...span('CpuProfilePercentage', formatPercentage(percentage)),
  ]
}
