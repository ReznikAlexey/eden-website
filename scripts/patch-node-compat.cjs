/**
 * Patches third-party packages to work with Node.js < 20.12.0.
 * crypto.hash and styleText were added in Node 20.12 / 21.7.
 */
const fs = require('fs')
const path = require('path')

const [major, minor] = process.versions.node.split('.').map(Number)
const needsPatch = major < 20 || (major === 20 && minor < 12) || (major === 21 && minor < 7)

if (!needsPatch) {
  console.log('Node.js >= 20.12 — no patches needed.')
  process.exit(0)
}

console.log(`Node.js ${process.versions.node} — applying compatibility patches...`)

const STYLE_TEXT_POLYFILL = `const __styleText=(fmt,txt)=>{const c={bold:['\\x1b[1m','\\x1b[22m'],dim:['\\x1b[2m','\\x1b[22m'],red:['\\x1b[31m','\\x1b[39m'],green:['\\x1b[32m','\\x1b[39m'],yellow:['\\x1b[33m','\\x1b[39m'],blue:['\\x1b[34m','\\x1b[39m'],cyan:['\\x1b[36m','\\x1b[39m'],gray:['\\x1b[90m','\\x1b[39m'],white:['\\x1b[37m','\\x1b[39m']};const a=Array.isArray(fmt)?fmt:[fmt];let s=txt;for(const f of a){const p=c[f];if(p)s=p[0]+s+p[1];}return s;};`

function patchFile(filePath, replacements) {
  if (!fs.existsSync(filePath)) return
  let src = fs.readFileSync(filePath, 'utf8')
  let changed = false
  for (const [from, to] of replacements) {
    if (src.includes(from)) {
      src = src.replace(from, to)
      changed = true
    }
  }
  if (changed) {
    fs.writeFileSync(filePath, src)
    console.log(`  ✓ ${path.relative(process.cwd(), filePath)}`)
  }
}

// @clack/core — replace: import{styleText as y}from"node:util";
patchFile('node_modules/@clack/core/dist/index.mjs', [
  [
    `import{styleText as y}from"node:util";`,
    `${STYLE_TEXT_POLYFILL}const y=__styleText;`,
  ],
])

// @clack/prompts — replace: import{styleText as t,stripVTControlCharacters as ne}from"node:util";
patchFile('node_modules/@clack/prompts/dist/index.mjs', [
  [
    `import{styleText as t,stripVTControlCharacters as ne}from"node:util";`,
    `import{stripVTControlCharacters as ne}from"node:util";${STYLE_TEXT_POLYFILL}const t=__styleText;`,
  ],
])

// Vite — replace crypto.hash with createHash fallback
patchFile('node_modules/vite/dist/node/chunks/config.js', [
  [
    `const h = crypto.hash("sha256", text, "hex").substring(0, length);`,
    `const h = (crypto.hash ?? ((a,d,e)=>{const _c=require("crypto").createHash(a);_c.update(d);return _c.digest(e);}))("sha256",text,"hex").substring(0,length);`,
  ],
])

console.log('Done.')
