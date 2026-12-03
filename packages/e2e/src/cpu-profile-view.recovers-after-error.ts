import type { Test } from '@lvce-editor/test-with-playwright'
import { expectCpuProfileError, openCpuProfile } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.recovers-after-error'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  await expectCpuProfileError(
    { Command, expect, FileSystem, Locator, Main },
    'broken-first',
    '{',
    'CPU profile is not valid JSON',
  )

  const profile = JSON.stringify({
    endTime: 1000,
    nodes: [{ callFrame: { functionName: 'recovered', url: 'recovered.js' }, id: 1 }],
    samples: [1],
    startTime: 0,
    timeDeltas: [1000],
  })
  await openCpuProfile({ Command, FileSystem, Main }, 'valid-second', profile)

  const view = Locator('.CpuProfileView')
  const functionName = Locator('.CpuProfileFunctionName')
  await expect(view).toBeVisible()
  await expect(functionName).toHaveText('recovered')
}
