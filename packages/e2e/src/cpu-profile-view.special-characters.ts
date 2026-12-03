import type { Test } from '@lvce-editor/test-with-playwright'
import { openCpuProfile } from './_cpuProfileTestUtils.ts'

export const name = 'cpu-profile-view.special-characters'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  const profile = JSON.stringify({
    nodes: [
      {
        callFrame: {
          columnNumber: 2,
          functionName: '<script>alert("x")</script> 🚀',
          lineNumber: 4,
          url: 'src/你好<&>.js',
        },
        id: 1,
      },
    ],
  })
  await openCpuProfile({ Command, FileSystem, Main }, 'special-characters', profile)

  const functionName = Locator('.CpuProfileFunctionName')
  const location = Locator('.CpuProfileLocationCell')
  const scripts = Locator('.CpuProfileView script')
  await expect(functionName).toHaveText('<script>alert("x")</script> 🚀')
  await expect(location).toHaveText('src/你好<&>.js:5:3')
  await expect(scripts).toHaveCount(0)
}
