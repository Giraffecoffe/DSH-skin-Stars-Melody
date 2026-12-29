// Self-contained tests for the Star's Melody DSH bundle.
// Run from the package directory with:  node --test test/star-symphony.test.mjs
// Node built-ins only: no jsdom, no network, no runtime dependencies.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const PKG_DIR = path.resolve(HERE, '..')
const OWN_PKG = JSON.parse(fs.readFileSync(path.join(PKG_DIR, 'package.json'), 'utf8'))
const WORKSPACE = OWN_PKG.name === '@local/dsh-skin-star-symphony'
  ? path.dirname(PKG_DIR)
  : path.dirname(path.dirname(PKG_DIR))
const LOCAL_DIR = path.join(WORKSPACE, 'dsh-skin-star-symphony')
const PUBLIC_DIR = path.join(WORKSPACE, 'release', 'dsh-skin-star-symphony')
const HAS_LOCAL_AND_PUBLIC = [LOCAL_DIR, PUBLIC_DIR].every(dir => fs.existsSync(path.join(dir, 'package.json')))
const ARTIFACTS = {
  zip: path.join(WORKSPACE, `dsh-skin-star-symphony-${OWN_PKG.version}.zip`),
  tgz: path.join(WORKSPACE, 'release', `dsh-skin-star-symphony-${OWN_PKG.version}.tgz`),
}

function readJson(file) { return JSON.parse(fs.readFileSync(file, 'utf8')) }
function readText(file) { return fs.readFileSync(file, 'utf8') }

function moduleIdentity(clientText) {
  const id = clientText.match(/__ModuleLoader__\.load\(\{\s*id:\s*'([^']+)'/)?.[1]
  const source = clientText.match(/const SOURCE = '([^']+)';/)?.[1]
  return { id, source }
}

function cordisRowName(text) {
  const m = text.match(/^\s*name:\s*['"]?([^'"\s]+)['"]?\s*$/m)
  return m?.[1]
}

// ---------------------------------------------------------------------------
// A deliberately small DOM. It implements only what client.js touches:
// body/head attributes, one style element, append/remove and a button tree.
// ---------------------------------------------------------------------------
class FakeElement {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase()
    this.attrs = new Map()
    this.dataset = {}
    this.style = {}
    this.children = []
    this.parentNode = null
    this.textContent = ''
    this.listeners = new Map()
  }
  setAttribute(key, value) {
    this.attrs.set(key, String(value))
    if (key.startsWith('data-')) {
      const prop = key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())
      this.dataset[prop] = String(value)
    }
  }
  getAttribute(key) { return this.attrs.has(key) ? this.attrs.get(key) : null }
  hasAttribute(key) { return this.attrs.has(key) }
  removeAttribute(key) { this.attrs.delete(key) }
  append(...nodes) { for (const n of nodes) this.appendChild(n) }
  appendChild(node) {
    if (node.parentNode) node.remove()
    node.parentNode = this
    this.children.push(node)
    return node
  }
  remove() {
    if (!this.parentNode) return
    const i = this.parentNode.children.indexOf(this)
    if (i >= 0) this.parentNode.children.splice(i, 1)
    this.parentNode = null
  }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set())
    this.listeners.get(type).add(fn)
  }
  removeEventListener(type, fn) { this.listeners.get(type)?.delete(fn) }
  querySelectorAll(selector) {
    const out = []
    const visit = n => {
      if (selector === '[data-star-symphony-reading-toggle]' && n.hasAttribute?.('data-star-symphony-reading-toggle')) out.push(n)
      for (const c of n.children || []) visit(c)
    }
    visit(this)
    return out
  }
}

function makeDocument() {
  const head = new FakeElement('head')
  const body = new FakeElement('body')
  return {
    head, body,
    createElement: tag => new FakeElement(tag),
  }
}

function fakeReactRuntime() {
  // A minimal hooks runtime sufficient for StarReadingToggle. It preserves
  // hook slots across explicit rerenders and runs each effect once.
  const slot = []
  const effectByKey = new Map()
  let curIndex = 0
  let pendingEffects = []
  let component = null
  let currentTree = null
  let effectCleanups = []

  const React = {
    createElement(type, props, ...children) {
      return { type, props: props || {}, children }
    },
    useState(initial) {
      const i = curIndex++
      if (!(i in slot)) slot[i] = typeof initial === 'function' ? initial() : initial
      const set = next => { slot[i] = typeof next === 'function' ? next(slot[i]) : next }
      return [slot[i], set]
    },
    useEffect(fn) {
      const i = curIndex++
      pendingEffects.push([i, fn])
    },
  }

  function render() {
    curIndex = 0
    pendingEffects = []
    currentTree = component({})
    for (const [i, fn] of pendingEffects) {
      if (!effectByKey.has(i)) {
        const cleanup = fn()
        effectByKey.set(i, cleanup)
        if (typeof cleanup === 'function') effectCleanups.push(cleanup)
      }
    }
    return currentTree
  }

  return {
    React,
    mount(fn) {
      component = fn
      return render()
    },
    rerender() { return render() },
    unmount() {
      for (const fn of effectCleanups.reverse()) fn()
      effectCleanups = []
    },
    get tree() { return currentTree },
  }
}

function loadPlugin(clientFile) {
  const doc = makeDocument()
  let captured
  const sandbox = {
    window: { __ModuleLoader__: { load(def) { captured = def } } },
    document: doc,
    console,
    Set, Map, Array, Object, Boolean, String, Number,
  }
  vm.runInNewContext(readText(clientFile), sandbox, { filename: clientFile })
  assert.ok(captured, 'client did not call window.__ModuleLoader__.load')
  return { captured, doc }
}

function applyPlugin(plugin, doc) {
  const effects = []
  const slotDisposers = []
  const slotCalls = []
  const registrations = new Map()
  let tokens = null
  let tokensDisposed = false
  const slots = {
    inject(name, callback) {
      slotCalls.push(`inject:${name}`)
      const dispose = callback()
      if (typeof dispose === 'function') slotDisposers.push(dispose)
      return dispose
    },
    register(options, component) {
      slotCalls.push(`register:${options.name}:${options.id ?? ''}`)
      registrations.set(options.name, { options, component })
      return () => { slotCalls.push(`dispose:${options.name}:${options.id ?? ''}`) }
    },
  }
  const ctx = {
    effect(fn, label) {
      const cleanup = fn()
      effects.push({ cleanup, label })
    },
    theme: {
      overrideTokens(source, value) {
        tokens = { source, value }
        return () => { tokensDisposed = true }
      },
    },
    slots,
  }
  plugin.apply(ctx)
  return {
    ctx, doc, slotCalls, registrations, get tokens() { return tokens }, get tokensDisposed() { return tokensDisposed },
    dispose() {
      while (slotDisposers.length) slotDisposers.pop()()
      while (effects.length) effects.pop().cleanup?.()
    },
  }
}
const LOCAL_CLIENT = path.join(PKG_DIR, 'client.js')

function createRun() {
  const runtime = fakeReactRuntime()
  const { captured, doc } = loadPlugin(LOCAL_CLIENT)
  const run = applyPlugin(captured.factory(name => name === 'react' ? runtime.React : null), doc)
  return { runtime, captured, doc, run }
}

// ---------------------------------------------------------------------------
// 1. Identity
// ---------------------------------------------------------------------------
test('local/public package, cordis row, ModuleLoader id and token SOURCE are unified', { skip: !HAS_LOCAL_AND_PUBLIC ? 'workspace sibling packages not present' : false }, () => {
  const local = readJson(path.join(LOCAL_DIR, 'package.json'))
  const pub = readJson(path.join(PUBLIC_DIR, 'package.json'))
  assert.equal(local.name, '@local/dsh-skin-star-symphony')
  assert.equal(pub.name, 'dsh-skin-star-symphony')
  assert.equal(local.version, pub.version)
  assert.match(local.version, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/, 'both manifests share a valid semver version')
  assert.equal(local.private, true)
  assert.notEqual(pub.private, true)
  assert.equal(pub.license, 'MIT')
  assert.equal(local.engines?.dsh, '^0.4.0-rc.1')
  assert.equal(pub.engines?.dsh, '^0.4.0-rc.1')
  assert.ok(pub.files.includes('test'))
  assert.ok(local.files.includes('test'))

  for (const [dir, pkg] of [[LOCAL_DIR, local], [PUBLIC_DIR, pub]]) {
    assert.equal(cordisRowName(readText(path.join(dir, 'cordis.patch.yml'))), pkg.name)
    const ident = moduleIdentity(readText(path.join(dir, 'client.js')))
    assert.equal(ident.id, pkg.name, 'ModuleLoader id')
    assert.equal(ident.source, pkg.name, 'theme token SOURCE')
    assert.equal(readJson(path.join(dir, 'locale', 'zh.json')).meta.title, '星之鸣奏')
    assert.equal(readJson(path.join(dir, 'locale', 'en.json')).meta.title, "Star's Melody")
  }
  assert.match(readText(path.join(LOCAL_DIR, 'cordis.patch.yml')), /name: '@local\/dsh-skin-star-symphony'/)
  assert.match(readText(path.join(PUBLIC_DIR, 'cordis.patch.yml')), /name: dsh-skin-star-symphony/)

  const r = createRun()
  assert.equal(r.captured.id, local.name)
  assert.equal(r.run.tokens.source, local.name)
  r.run.dispose()
})

test('113 theme tokens, dark-only values and exact source', () => {
  const { run } = createRun()
  assert.equal(Object.keys(run.tokens.value).length, 113)
  for (const [name, pair] of Object.entries(run.tokens.value)) {
    assert.equal(pair.light, pair.dark, `${name} must be dark-only`)
    assert.equal(typeof pair.light, 'string')
  }
  assert.equal(run.tokens.source, loadedIdentity())
  assert.equal(run.tokens.value['--dsw-alias-button-primary-fill'].dark, '#F2D18A')
  assert.equal(run.tokens.value['--dsw-alias-label-primary'].dark, '#F5F3FF')
  run.dispose()
})

function loadedIdentity() { return moduleIdentity(readText(LOCAL_CLIENT)).id }

// ---------------------------------------------------------------------------
// 2. apply(), slots, mode switching and full cleanup
// ---------------------------------------------------------------------------
test('apply registers hero slot and a real conversation.input.left mode toggle', () => {
  const { doc, run } = createRun()
  assert.ok(run.slotCalls.includes('inject:conversation.hero.brand.mark'))
  assert.ok(run.slotCalls.includes('register:conversation.hero.brand.mark:'))
  assert.ok(run.slotCalls.includes('inject:conversation.input.left'))
  assert.ok(run.slotCalls.includes('register:conversation.input.left:star-symphony-reading-toggle'))
  assert.ok(doc.body.hasAttribute('data-dsh-star-symphony'))
  const style = doc.head.children.find(el => el.tagName === 'STYLE' && el.dataset.dshSkin === 'star-symphony')
  assert.ok(style, 'style element must exist')
  for (const marker of [
    'padding-top: calc(39.4% + 4px)',
    'prefers-reduced-motion: reduce',
    '[data-star-symphony-reading-toggle]',
    '[data-dsh-star-symphony-reading]',
    '[data-conversation-scroll]',
  ]) assert.ok(style.textContent.includes(marker), `stylesheet missing ${marker}`)
  assert.equal(doc.body.hasAttribute('data-dsh-star-symphony-reading'), false, 'default mode is immersive')
  run.dispose()
})

test('reading mode toggle updates the live body attribute and label, then cleans everything on disable', () => {
  const { runtime, doc, run } = createRun()
  try {
    const reg = run.registrations.get('conversation.input.left')
    const tree0 = runtime.mount(reg.component)
    assert.equal(tree0.type, 'button')
    assert.equal(tree0.props['aria-pressed'], false)
    assert.equal(tree0.props['data-star-symphony-reading-state'], 'immersive')
    assert.equal(doc.body.hasAttribute('data-dsh-star-symphony-reading'), false)

    tree0.props.onClick()
    assert.equal(doc.body.hasAttribute('data-dsh-star-symphony-reading'), true)
    const tree1 = runtime.rerender()
    assert.equal(tree1.props['aria-pressed'], true)
    assert.equal(tree1.props['data-star-symphony-reading-state'], 'reading')
    const labelNode = tree1.children.flat(Infinity).find(node => node?.props && 'data-star-symphony-reading-label' in node.props)
    assert.equal(labelNode.children[0], '阅读')

    tree1.props.onClick()
    assert.equal(doc.body.hasAttribute('data-dsh-star-symphony-reading'), false)
    assert.equal(runtime.rerender().props['aria-pressed'], false)

    // Turn it on again and dispose exactly as the host would disable the plugin.
    runtime.rerender().props.onClick()
    assert.equal(doc.body.hasAttribute('data-dsh-star-symphony-reading'), true)
    runtime.unmount()
    run.dispose()
    assert.equal(doc.body.hasAttribute('data-dsh-star-symphony-reading'), false, 'reading attribute must be cleared')
    assert.equal(doc.body.hasAttribute('data-dsh-star-symphony'), false, 'theme attribute must be cleared')
    assert.equal(doc.head.children.filter(el => el.dataset.dshSkin === 'star-symphony').length, 0, 'style must be removed')
    assert.equal(run.tokensDisposed, true, 'theme override must be disposed')
    assert.ok(run.slotCalls.some(s => s.startsWith('dispose:conversation.input.left')))
  } finally {
    run.dispose()
  }
})

// ---------------------------------------------------------------------------
// 3. Packaging consistency (ZIP + TGZ read with Node built-ins only)
// ---------------------------------------------------------------------------
function listFiles(root, relative = '') {
  const out = []
  for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
    if (entry.name === '.DS_Store' || entry.name === 'node_modules' || entry.name === '.git') continue
    const rel = relative ? `${relative}/${entry.name}` : entry.name
    if (entry.isDirectory()) out.push(...listFiles(root, rel))
    else out.push(rel)
  }
  return out.sort()
}
function readZip(file) {
  const b = fs.readFileSync(file)
  let eocd = -1
  for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) {
    if (b.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  assert.ok(eocd >= 0, 'ZIP EOCD not found')
  const count = b.readUInt16LE(eocd + 10)
  let o = b.readUInt32LE(eocd + 16)
  const out = new Map()
  for (let i = 0; i < count; i++) {
    assert.equal(b.readUInt32LE(o), 0x02014b50)
    const method = b.readUInt16LE(o + 10)
    const csize = b.readUInt32LE(o + 20)
    const usize = b.readUInt32LE(o + 24)
    const nl = b.readUInt16LE(o + 28), el = b.readUInt16LE(o + 30), cl = b.readUInt16LE(o + 32)
    const lho = b.readUInt32LE(o + 42)
    const name = b.subarray(o + 46, o + 46 + nl).toString('utf8')
    if (!name.endsWith('/')) {
      const lnl = b.readUInt16LE(lho + 26), lel = b.readUInt16LE(lho + 28)
      const raw = b.subarray(lho + 30 + lnl + lel, lho + 30 + lnl + lel + csize)
      const data = method === 0 ? raw : method === 8 ? zlib.inflateRawSync(raw) : (() => { throw new Error(`unsupported ZIP method ${method}`) })()
      assert.equal(data.length, usize)
      out.set(name, Buffer.from(data))
    }
    o += 46 + nl + el + cl
  }
  return out
}
function readTgz(file) {
  const buf = zlib.gunzipSync(fs.readFileSync(file))
  const out = new Map()
  let o = 0
  while (o + 512 <= buf.length) {
    const h = buf.subarray(o, o + 512)
    if (h.every(byte => byte === 0)) break
    const name = h.subarray(0, 100).toString('utf8').replace(/\0.*$/s, '')
    const size = parseInt(h.subarray(124, 136).toString('ascii').replace(/\0.*$/s, '').trim() || '0', 8)
    const type = String.fromCharCode(h[156] || 48)
    o += 512
    const data = Buffer.from(buf.subarray(o, o + size))
    o += Math.ceil(size / 512) * 512
    if (type !== '0' || !name.startsWith('package/')) continue
    out.set(name.slice('package/'.length), data)
  }
  return out
}

test(`${OWN_PKG.version} ZIP and TGZ exactly mirror their source directories (including tests)`, { skip: !fs.existsSync(ARTIFACTS.zip) || !fs.existsSync(ARTIFACTS.tgz) ? `${OWN_PKG.version} artifacts not built yet` : false }, () => {
  const localFiles = listFiles(LOCAL_DIR)
  const publicFiles = listFiles(PUBLIC_DIR)
  const zip = readZip(ARTIFACTS.zip)
  const tgz = readTgz(ARTIFACTS.tgz)
  const zipRel = new Map([...zip].map(([k, v]) => [k.replace(/^dsh-skin-star-symphony\//, ''), v]))
  assert.deepEqual([...zipRel.keys()].sort(), localFiles)
  for (const rel of localFiles) assert.ok(zipRel.get(rel).equals(fs.readFileSync(path.join(LOCAL_DIR, rel))), `ZIP mismatch: ${rel}`)
  assert.deepEqual([...tgz.keys()].sort(), publicFiles)
  for (const rel of publicFiles) assert.ok(tgz.get(rel).equals(fs.readFileSync(path.join(PUBLIC_DIR, rel))), `TGZ mismatch: ${rel}`)
  assert.equal(JSON.parse(zipRel.get('package.json')).name, '@local/dsh-skin-star-symphony')
  assert.equal(JSON.parse(tgz.get('package.json')).name, 'dsh-skin-star-symphony')
  assert.equal(moduleIdentity(zipRel.get('client.js').toString()).id, '@local/dsh-skin-star-symphony')
  assert.equal(moduleIdentity(tgz.get('client.js').toString()).id, 'dsh-skin-star-symphony')
  assert.ok(localFiles.includes('test/star-symphony.test.mjs'))
})

// ---------------------------------------------------------------------------
// 4. Static safety + responsive / reduced-motion contract
// ---------------------------------------------------------------------------
test('client and host entries contain no remote-request or dangerous dynamic execution APIs', () => {
  const files = [...new Set(['client.js', 'index.js'].flatMap(f => [path.join(PKG_DIR, f), ...(HAS_LOCAL_AND_PUBLIC ? [path.join(LOCAL_DIR, f), path.join(PUBLIC_DIR, f)] : [])]))]
  const forbidden = [
    [/https?:\/\//, 'remote URL'],
    [/\bfetch\s*\(/, 'fetch()'], [/XMLHttpRequest/, 'XMLHttpRequest'], [/WebSocket/, 'WebSocket'], [/sendBeacon/, 'sendBeacon'],
    [/\beval\s*\(/, 'eval()'], [/\bnew\s+Function\b/, 'new Function'], [/document\.write\s*\(/, 'document.write()'], [/innerHTML/, 'innerHTML'],
  ]
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8')
    for (const [re, label] of forbidden) assert.equal(re.test(text), false, `${path.basename(file)} uses ${label}`)
  }
})

test('hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present', () => {
  const { doc, run } = createRun()
  try {
    const css = doc.head.children.find(el => el.dataset.dshSkin === 'star-symphony').textContent
    assert.equal(css.includes('translateY(160px)'), false)
    assert.ok(css.includes('padding-top: calc(39.4% + 4px)'))
    assert.ok(css.includes('justify-content: flex-start'))
    assert.ok(css.includes('padding-bottom: 0'))
    assert.ok(css.includes('[data-star-symphony-reading-toggle]'))
    assert.ok(css.includes('data-dsh-star-symphony-reading'))
    assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'))
    assert.ok(css.includes('--dsh-content-font-size: 18px !important'))
    assert.ok(css.includes('--dsh-code-font-size: 15px !important'))
    assert.ok(css.includes('--dsh-terminal-font-size: 16px !important'))
    assert.ok(css.includes('font-size: 14px'))
    assert.ok(css.includes('font-size: 15px'))
    assert.ok(/\[data-star-symphony-mark\][^{]*\{[^}]*transform: none !important/s.test(css))
    assert.ok(/button\[class\*="_primary"\][^{]*\{[^}]*transform: none !important/s.test(css))
  } finally {
    run.dispose()
  }
})
