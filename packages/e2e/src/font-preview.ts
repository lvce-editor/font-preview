import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'font-preview'

// The virtual DOM preview has yet to be verified in the bundled editor.
export const skip = 1

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main }) => {
  const tmpDir = await FileSystem.getTmpDir({ scheme: 'file' })
  await FileSystem.writeFile(`${tmpDir}/test.ttf`, 'invalid font data is sufficient to exercise the view')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)

  await Main.openUri(`${tmpDir}/test.ttf`)

  const preview = Locator('.FontPreview')
  await expect(preview).toBeVisible()
  const sample = Locator('.FontPreviewSampleLarge')
  await expect(sample).toHaveText('The quick brown fox jumps over the lazy dog.')
}
