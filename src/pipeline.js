// One generation end to end: model + validator loop, then the headless render check.
// Shared by the CLI and the eval runner.
import fs from 'node:fs'
import path from 'node:path'
import { createValidator } from './validate/index.js'
import { generateScreen, anthropicCaller } from './generate/index.js'
import { renderHeadless, closeBrowser } from './render/headless.js'
import { adapterForCatalog } from './adapters/index.js'

export function loadCatalog(catalogPath) {
  if (!fs.existsSync(catalogPath)) throw new Error(`No catalog at ${catalogPath}. Run: dsnative ingest <package-or-path>`)
  return JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
}

export function createPipeline({ catalog, projectRoot, policy, lang, model, effort, maxRetries, render = true, callModel, baseline = false }) {
  const adapter = adapterForCatalog(catalog)
  lang ||= adapter.defaultLang
  if (!adapter.langs.includes(lang)) throw new Error(`${adapter.label} screens are written as ${adapter.langs.join(' or ')}, not ${lang}.`)
  const validator = createValidator({ catalog, projectRoot, policy, lang })
  const buildPrompt = baseline ? adapter.prompts.buildBaselinePrompt : adapter.prompts.buildSystemPrompt
  if (!buildPrompt) throw new Error(`There is no baseline prompt for ${adapter.label} design systems yet.`)
  const system = buildPrompt(catalog, { policy, lang })
  const caller = callModel || anthropicCaller()
  return {
    system,
    lang,
    async run(description, { onEvent, signal } = {}) {
      const renderCheck = render ? code => renderHeadless(code, { catalog, projectRoot, lang, providers: policy?.previewProviders }) : null
      const gen = await generateScreen({ description, catalog, validator, model, effort, lang, maxRetries, callModel: caller, policy, system, onEvent, renderCheck, signal })
      // Code that never passed the validator was not rendered inside the loop; render it once
      // so the result still says whether it runs.
      if (render && !gen.stopped && gen.code.trim() && !gen.render) gen.render = await renderCheck(gen.code)
      return gen
    },
    /** Frees the type checker and closes the headless browser. */
    async dispose() { validator.dispose(); await closeBrowser() },
  }
}

export function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'screen'
}

export function writeResult(result, { dir, name, lang = 'jsx', description }) {
  fs.mkdirSync(dir, { recursive: true })
  const codePath = path.join(dir, `${name}.${lang}`)
  if (result.code) fs.writeFileSync(codePath, result.code.endsWith('\n') ? result.code : result.code + '\n')
  const jsonPath = path.join(dir, `${name}.json`)
  fs.writeFileSync(jsonPath, JSON.stringify({ description, lang, ...result }, null, 2))
  return { codePath: result.code ? codePath : null, jsonPath }
}
