// Licence notices for published gallery files: packages found from the files bundled.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { licenseNotices, metafileInputs } from '../src/gallery/licenses.js'

let tmp
const write = (rel, text) => { const f = path.join(tmp, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); return f }
before(() => { tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-licenses-'))) })
after(() => fs.rmSync(tmp, { recursive: true, force: true }))

test('licences: one notice per package, with its licence text', () => {
  write('node_modules/lib-a/package.json', JSON.stringify({ name: 'lib-a', version: '1.2.0', license: 'MIT', repository: 'git+https://github.com/x/lib-a.git' }))
  write('node_modules/lib-a/LICENSE.md', 'MIT License\n\nCopyright (c) Lib A authors')
  // A nested package.json without a name (dist/esm) belongs to the package above it.
  write('node_modules/lib-a/dist/esm/package.json', '{"type":"module"}')
  const a1 = write('node_modules/lib-a/dist/esm/one.js', '')
  const a2 = write('node_modules/lib-a/dist/two.js', '')
  write('node_modules/lib-b/package.json', JSON.stringify({ name: 'lib-b', version: '2.0.0', license: 'Apache-2.0', author: { name: 'B Corp' } }))
  const b = write('node_modules/lib-b/index.js', '')
  // The same package twice in the tree is listed once.
  write('node_modules/lib-c/node_modules/lib-a/package.json', JSON.stringify({ name: 'lib-a', version: '1.2.0', license: 'MIT' }))
  const a3 = write('node_modules/lib-c/node_modules/lib-a/index.js', '')

  const n = licenseNotices([a1, a2, b, a3], { title: 'screens.js' })
  assert.deepEqual(n.packages.map(p => [p.name, p.version, p.license, p.hasText]), [['lib-a', '1.2.0', 'MIT', true], ['lib-b', '2.0.0', 'Apache-2.0', false]])
  assert.match(n.text, /^Third-party software in screens\.js/)
  assert.match(n.text, /^lib-a 1\.2\.0 \(MIT\)\nhttps:\/\/github\.com\/x\/lib-a\n\nMIT License\n\nCopyright \(c\) Lib A authors$/m)
  assert.match(n.text, /No licence file ships with this package\. Its package\.json gives the licence as Apache-2\.0 and the author as B Corp/)
  assert.deepEqual(n.missing, ['lib-b@2.0.0'])
  assert.deepEqual(n.unpackaged, [])
})

test('licences: files outside any named package are listed for a look', () => {
  const loose = path.join(fs.realpathSync(os.tmpdir()), `dsnative-loose-${process.pid}.js`)
  fs.writeFileSync(loose, '')
  try {
    const n = licenseNotices([loose])
    assert.deepEqual(n.unpackaged, [loose])
    assert.match(n.text, /belong to no package[\s\S]*dsnative-loose-/)
  } finally { fs.rmSync(loose) }
})

test('licences: metafile inputs skip stdin, plugin namespaces and virtual files', () => {
  const real = write('src/real.js', '')
  const inputs = metafileInputs({ inputs: { '<stdin>': {}, 'dsnative:screen-1': {}, 'virtual-entry.jsx': {}, [path.relative(tmp, real)]: {} } }, tmp)
  assert.deepEqual(inputs, [real])
})
