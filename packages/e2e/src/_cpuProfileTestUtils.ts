import type { TestApi } from '@lvce-editor/test-with-playwright'

export const openCpuProfile = async (
  { Command, FileSystem, Main }: Pick<TestApi, 'FileSystem' | 'Main' | 'Command'>,
  fileName: string,
  content: string,
): Promise<void> => {
  const temporaryDirectory = await FileSystem.getTmpDir()
  const uri = `${temporaryDirectory}/${fileName}.cpuprofile`
  await FileSystem.writeFile(uri, content)
  await Command.execute('Workspace.setUri', temporaryDirectory)
  await Main.openUri(uri)
}

export const expectCpuProfileError = async (
  {
    Command,
    expect,
    FileSystem,
    Locator,
    Main,
  }: Pick<TestApi, 'FileSystem' | 'Locator' | 'Main' | 'Command' | 'expect'>,
  fileName: string,
  content: string,
  message: string,
): Promise<void> => {
  const temporaryDirectory = await FileSystem.getTmpDir()
  const uri = `${temporaryDirectory}/${fileName}.cpuprofile`
  await FileSystem.writeFile(uri, content)
  await Command.execute('Workspace.setUri', temporaryDirectory)
  await Main.openUri(uri)
  const error = Locator('.Viewlet.Error')
  await expect(error).toBeVisible()
  await expect(error).toContainText(`Error: ${message}`)
}
