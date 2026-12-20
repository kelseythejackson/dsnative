// Make a project folder the bundler can resolve packages from: links a design system fixture
// and this repo's React into its node_modules.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

export function linkPackages(dir, fixture, { react = true } = {}) {
  const links = fixture ? [[fixture, JSON.parse(fs.readFileSync(path.join(fixture, 'package.json'), 'utf8')).name]] : []
  if (react) for (const pkg of ['react', 'react-dom', 'scheduler']) links.push([path.join(root, 'node_modules', pkg), pkg])
  for (const [from, name] of links) {
    const to = path.join(dir, 'node_modules', name)
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.symlinkSync(from, to, 'dir')
  }
}
