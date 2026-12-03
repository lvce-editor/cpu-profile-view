import type { Test } from '@lvce-editor/test-with-playwright'
import { openCpuProfile } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.hit-count-profile'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  const profile = JSON.stringify({
    endTime: 6000,
    nodes: [
      { callFrame: { functionName: '(root)', url: '' }, children: [2], hitCount: 0, id: 1 },
      { callFrame: { functionName: 'work', url: 'worker.js' }, hitCount: 3, id: 2 },
    ],
    startTime: 0,
  })
  await openCpuProfile({ Command, FileSystem, Main }, 'hit-count', profile)

  const summary = Locator('.CpuProfileSummary')
  const functions = Locator('.CpuProfileFunctionName')
  await expect(summary).toHaveText('6.00 ms total · 0 samples')
  await expect(functions).toHaveCount(2)
  const selectedFunction = functions.nth(1)
  await expect(selectedFunction).toHaveText('work')
}
