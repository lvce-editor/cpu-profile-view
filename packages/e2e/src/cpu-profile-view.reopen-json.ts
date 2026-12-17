import type { Test } from '@lvce-editor/test-with-playwright'
import { profile } from './cpu-profile-view.ts'

export const name = 'cpu-profile-view.reopen-json'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, QuickPick }) => {
  const temporaryDirectory = await FileSystem.getTmpDir()
  const uri = `${temporaryDirectory}/dashboard.json`
  await FileSystem.writeFile(uri, profile)
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', temporaryDirectory)

  await Main.openUri(uri)

  const reopenPromise = Command.execute('Main.reopenEditorWith')
  // eslint-disable-next-line e2e/no-timeouts -- The pinned runner checks visibility before the asynchronous reopen picker has mounted.
  await new Promise((resolve) => setTimeout(resolve, 500))
  const cpuProfileChoice = Locator('.QuickPickItem', { hasText: 'CPU Profile' })
  await expect(cpuProfileChoice).toBeVisible()
  await QuickPick.selectItem('CPU Profile')
  await reopenPromise

  const view = Locator('.CpuProfileView')
  const summary = Locator('.CpuProfileSummary')
  await expect(view).toBeVisible()
  await expect(summary).toHaveText('10.00 ms total · 4 samples')
}
