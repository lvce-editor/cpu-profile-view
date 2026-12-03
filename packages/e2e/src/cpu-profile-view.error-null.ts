import type { Test } from '@lvce-editor/test-with-playwright'
import { expectCpuProfileError } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.error-null'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  await expectCpuProfileError(
    { Command, expect, FileSystem, Locator, Main },
    'null',
    'null',
    'CPU profile must be a JSON object',
  )
}
