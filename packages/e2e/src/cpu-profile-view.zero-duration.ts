import type { Test } from '@lvce-editor/test-with-playwright'
import { openCpuProfile } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.zero-duration'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  const profile = JSON.stringify({
    nodes: [{ callFrame: { functionName: '(root)', url: '' }, id: 1 }],
  })
  await openCpuProfile({ Command, FileSystem, Main }, 'zero-duration', profile)

  const summary = Locator('.CpuProfileSummary')
  const functions = Locator('.CpuProfileFunctionName')
  await expect(summary).toHaveText('0 μs total · 0 samples')
  await expect(functions).toHaveCount(1)
}
