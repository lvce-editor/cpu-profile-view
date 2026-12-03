import type { Test } from '@lvce-editor/test-with-playwright'
import { openCpuProfile } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.large-depth'

const depth = 20_000

const createProfile = (): string => {
  const nodes = Array.from({ length: depth }, (_, index) => {
    const id = index + 1
    return {
      callFrame: { columnNumber: 0, functionName: `depth${id}`, lineNumber: id - 1, url: 'deep.js' },
      ...(id < depth && { children: [id + 1] }),
      id,
    }
  })
  return JSON.stringify({ endTime: 1000, nodes, samples: [1], startTime: 0, timeDeltas: [1000] })
}

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  await openCpuProfile({ Command, FileSystem, Main }, 'large-depth', createProfile())

  const rows = Locator('.CpuProfileTableRow')
  const functionNames = Locator('.CpuProfileFunctionName')
  await expect(rows).toHaveCount(2)
  const firstFunctionName = functionNames.nth(0)
  await expect(firstFunctionName).toHaveText('depth1')
  const selectedFunctionName = functionNames.nth(1)
  await expect(selectedFunctionName).toHaveText('depth2')
}
