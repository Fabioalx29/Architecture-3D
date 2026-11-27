// Verifica as traduções sem precisar abrir o navegador:
//  1. os três arquivos têm exatamente as mesmas chaves (plurais normalizados);
//  2. toda chave usada no código (t('...'), labelKey) existe;
//  3. nenhuma chave está sem uso;
//  4. não há texto visível fixo nos componentes (.tsx).
// Uso: npm run i18n:check
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const langs = ['en', 'pt-BR', 'ja']
// Nome da marca e unidades não são traduzidos
const ALLOWED_TEXT = new Set(['Architecture', '3D', 'm²', '←'])
const PLURAL = /_(zero|one|two|few|many|other)$/
let failed = false
const fail = (msg) => {
  failed = true
  console.error('✗ ' + msg)
}

function flatten(value, prefix = '', out = new Set()) {
  if (value !== null && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out)
  } else {
    out.add(prefix.replace(PLURAL, ''))
  }
  return out
}

const locales = Object.fromEntries(
  langs.map((l) => [l, JSON.parse(readFileSync(join(root, `src/locales/${l}.json`), 'utf8'))]),
)
const keys = Object.fromEntries(langs.map((l) => [l, flatten(locales[l])]))

// 0. textos vazios
function empties(value, path = '') {
  if (typeof value === 'string') return value.trim() === '' ? [path] : []
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => empties(v, path ? `${path}.${k}` : k))
  return []
}
for (const l of langs) for (const p of empties(locales[l])) fail(`[${l}] texto vazio: ${p}`)

// 1. paridade
for (const l of langs.slice(1)) {
  for (const k of keys.en) if (!keys[l].has(k)) fail(`[${l}] falta a chave: ${k}`)
  for (const k of keys[l]) if (!keys.en.has(k)) fail(`[${l}] chave a mais (não existe em en): ${k}`)
}
console.log(`Chaves por idioma: ${langs.map((l) => `${l}=${keys[l].size}`).join(', ')}`)

// 2/3. uso no código
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(ts|tsx)$/.test(name)) out.push(p)
  }
  return out
}
const files = walk(join(root, 'src'))
const used = new Set()
const prefixes = new Set()
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  for (const m of src.matchAll(/\bt\(\s*(['"`])([^'"`]+)\1/g)) {
    const key = m[2]
    if (key.includes('${')) prefixes.add(key.split('${')[0])
    else used.add(key)
  }
  for (const m of src.matchAll(/labelKey:\s*'([^']+)'/g)) used.add(m[1])
}
const exists = (k) => keys.en.has(k) || [...keys.en].some((x) => x.startsWith(k + '.'))
for (const k of used) if (!exists(k)) fail(`chave usada no código e ausente nos locales: ${k}`)
for (const p of prefixes)
  if (![...keys.en].some((x) => x.startsWith(p))) fail(`prefixo dinâmico sem chaves: ${p}`)

const isUsed = (k) =>
  used.has(k) ||
  [...used].some((u) => k.startsWith(u + '.')) ||
  [...prefixes].some((p) => k.startsWith(p)) ||
  // projects.items.<slug>.* é lido em bloco por useProjects
  k.startsWith('projects.items.')
// dinâmicas do tipo notFound.${scope}.x e categories.${x} são cobertas pelos prefixos acima
for (const k of keys.en) {
  if (!isUsed(k) && !/^(notFound\.(page|project)\.)/.test(k)) fail(`chave sem uso: ${k}`)
}

// 4. texto fixo nos componentes
const attr = /\b(aria-label|alt|title|placeholder)="([^"{}]*[A-Za-zÀ-ÿ][^"{}]*)"/g
for (const f of files.filter((x) => x.endsWith('.tsx'))) {
  const src = readFileSync(f, 'utf8')
  const rel = relative(root, f)
  for (const m of src.matchAll(attr)) fail(`${rel}: atributo com texto fixo ${m[1]}="${m[2]}"`)
  for (const m of src.matchAll(/>\s*([^<>{}\n]*[A-Za-zÀ-ÿ][^<>{}\n]*?)\s*</g)) {
    const text = m[1].trim()
    if (text && !ALLOWED_TEXT.has(text) && !/^[=?:&|()\s]*$/.test(text) && !/=>|&&|\|\||\?/.test(text)) {
      fail(`${rel}: texto fixo no JSX: "${text}"`)
    }
  }
  // linhas de texto puro dentro de JSX (multilinha)
  for (const [i, line] of src.split('\n').entries()) {
    const t = line.trim()
    if (ALLOWED_TEXT.has(t)) continue
    if (/^[A-Z][^<>{}=;()]*[a-z.,]$/.test(t) && !/^(import|export|const|type|interface|return|function)\b/.test(t) && !t.startsWith('//') && !t.startsWith('*') && !t.startsWith('/*'))
      fail(`${rel}:${i + 1}: possível texto fixo: "${t}"`)
  }
}

if (failed) {
  console.error('\nVerificação de i18n falhou.')
  process.exit(1)
}
console.log('✓ Traduções consistentes: mesmas chaves nos 3 idiomas, todas em uso, sem texto fixo nos componentes.')
