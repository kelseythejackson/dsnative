// Type-check generated code against the design system's own published type declarations.
// This catches what static rules cannot see: non-literal values, wrong callback shapes,
// union props, and anything else the library's types forbid. The language service is kept
// alive between checks, so only the first check pays the cost of loading the library's types.
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const MAX_MESSAGE = 500
const IGNORED_CODES = new Set([2307, 2792, 7016])

/**
 * moduleMap: optional Map(importPath -> absolute .d.ts) so a design system that is not installed
 * under node_modules (a monorepo package, a local checkout) still resolves to its own types.
 */
export function createTypeChecker({ projectRoot = process.cwd(), moduleMap = new Map() } = {}) {
  const fileName = path.join(projectRoot, '__dsnative_check__.tsx')
  let text = ''
  let version = 0
  const options = {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    skipLibCheck: true,
    noEmit: true,
    // Generated JSX has no annotations; only errors about the design system's API matter.
    strict: false,
    noImplicitAny: false,
    esModuleInterop: true,
    allowSyntheticDefaultImports: true,
    types: [],
  }
  const host = {
    getScriptFileNames: () => [fileName],
    getScriptVersion: f => (f === fileName ? String(version) : '0'),
    getScriptSnapshot: f => {
      if (f === fileName) return ts.ScriptSnapshot.fromString(text)
      if (!fs.existsSync(f)) return undefined
      return ts.ScriptSnapshot.fromString(fs.readFileSync(f, 'utf8'))
    },
    getCurrentDirectory: () => projectRoot,
    getCompilationSettings: () => options,
    getDefaultLibFileName: o => ts.getDefaultLibFilePath(o),
    fileExists: f => f === fileName || ts.sys.fileExists(f),
    readFile: f => (f === fileName ? text : ts.sys.readFile(f)),
    readDirectory: ts.sys.readDirectory,
    directoryExists: ts.sys.directoryExists,
    getDirectories: ts.sys.getDirectories,
    realpath: ts.sys.realpath,
    resolveModuleNames: (names, containingFile) => names.map(name => {
      if (moduleMap.has(name)) return { resolvedFileName: moduleMap.get(name), extension: ts.Extension.Dts, isExternalLibraryImport: true }
      return ts.resolveModuleName(name, containingFile, options, ts.sys).resolvedModule
    }),
  }
  const service = ts.createLanguageService(host, ts.createDocumentRegistry())

  return {
    /** Returns violations {rule:'type-error', severity, message, line, column, code}. */
    check(code) {
      text = code
      version++
      const diags = [...service.getSyntacticDiagnostics(fileName), ...service.getSemanticDiagnostics(fileName)]
      const sf = service.getProgram().getSourceFile(fileName)
      return diags
        .filter(d => d.category === ts.DiagnosticCategory.Error)
        // Unresolvable imports are the static import rule's job; libraries shipped without
        // types are then simply unchecked here instead of producing noise.
        .filter(d => !IGNORED_CODES.has(d.code))
        .map(d => {
          const pos = d.start != null && sf ? sf.getLineAndCharacterOfPosition(d.start) : null
          return {
            rule: 'type-error',
            severity: 'error',
            code: d.code,
            message: shorten(ts.flattenDiagnosticMessageText(d.messageText, '\n')),
            line: pos ? pos.line + 1 : null,
            column: pos ? pos.character + 1 : null,
          }
        })
    },
    dispose() { service.dispose() },
  }
}

// Library types can produce very long messages (polymorphic components especially).
// Keep the first line and the last, most specific line of the elaboration chain.
function shorten(msg) {
  const lines = msg.split('\n').map(l => l.trim()).filter(Boolean)
  let out = lines.length > 2 ? `${lines[0]} ... ${lines[lines.length - 1]}` : lines.join(' ')
  out = out.replace(/import\("[^"]+"\)\./g, '')
  return out.length > MAX_MESSAGE ? out.slice(0, MAX_MESSAGE - 3) + '...' : out
}
