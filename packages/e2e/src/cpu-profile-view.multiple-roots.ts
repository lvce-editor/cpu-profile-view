import type { Test } from '@lvce-editor/test-with-playwright'
import { openCpuProfile } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.multiple-roots'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  const profile = JSON.stringify({
    endTime: 2000,
    nodes: [
      { callFrame: { functionName: 'main-thread', url: 'main.js' }, id: 1 },
      { callFrame: { functionName: 'worker-thread', url: 'worker.js' }, id: 2 },
    ],
    samples: [2],
    startTime: 0,
    timeDeltas: [2000],
  })
  await openCpuProfile({ Command, FileSystem, Main }, 'multiple-roots', profile)

  const functions = Locator('.CpuProfileFunctionName')
  await expect(functions).toHaveCount(2)
  const firstFunction = functions.nth(0)
  await expect(firstFunction).toHaveText('main-thread')
  const selectedFunction = functions.nth(1)
  await expect(selectedFunction).toHaveText('worker-thread')
}
