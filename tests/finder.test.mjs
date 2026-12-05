import test from 'node:test'
import assert from 'node:assert/strict'
import { options, recommend, plan } from '../docs/app.js'
import { esc, safeUrl, makeHtml, read, templates } from '../scripts/build.mjs'

const data = JSON.parse(await read('data/strategies.json'))
const { strategies, sources } = data
const { resource } = JSON.parse(await read('release.json'))
const scenario = {
  products: 'B2B SaaS', stages: 'mvp', audiences: 'businesses',
  budget: 'zero', objectives: '10', capacity: 'solo founder'
}

test('complete strategy dataset and safe sources', async () => {
  assert.ok(strategies.length >= 12 && strategies.length <= 15)
  assert.equal(new Set(strategies.map(row => row.id)).size, strategies.length)
  for (const [, url] of Object.values(sources)) assert.ok(safeUrl(url), url)
  for (const row of strategies) {
    assert.match(row.id, /^[a-z-]+$/)
    for (const [field, values] of Object.entries(options)) {
      const actual = Array.isArray(row[field]) ? row[field] : [row[field]]
      assert.ok(actual.length && actual.every(value =>
        values.includes(value) || (value === '*' && ['products', 'audiences'].includes(field))
      ), row.id + ' ' + field)
    }
    for (const key of ['title', 'effort', 'resources', 'kpis', 'limitations']) assert.ok(row[key].trim())
    assert.equal(row.steps.length, 3)
    assert.ok(row.steps.every(step => step.trim()))
    assert.ok(row.references.every(ref => Object.hasOwn(sources, ref)))
  }
  assert.equal(await read('docs/data/strategies.json'), await read('data/strategies.json'))
})

test('founder scenarios, budget caps and deterministic ties', () => {
  const ids = input => recommend(strategies, input).map(({ row }) => row.id)
  assert.deepEqual(ids(scenario), ['communities', 'pilots', 'interviews'])
  assert.deepEqual(ids({ ...scenario, stages: 'idea', products: 'developer tool', audiences: 'developers' }), ['developer', 'interviews', 'social'])
  const growth = { ...scenario, stages: 'growth', objectives: '1000', capacity: 'small team' }
  assert.ok(!ids(growth).includes('plg'))
  assert.ok(ids({ ...growth, budget: 'flexible' }).includes('plg'))
  assert.deepEqual(ids({ ...scenario, stages: 'unknown' }), [])
  assert.equal(plan(strategies[0]).length, 7)
  assert.deepEqual(recommend([...strategies].reverse(), scenario), recommend(strategies, scenario))
})

test('static cards, form controls, safe rendering and downloads', async () => {
  const html = await read('docs/index.html')
  assert.equal(html, makeHtml(data, resource))
  for (const row of strategies) assert.ok(html.includes('<h3>' + esc(row.title) + '</h3>'))
  for (const key of Object.keys(options)) assert.ok(html.includes('select name="' + key + '" required'))
  assert.equal(esc('<script>&"'), '&lt;script&gt;&amp;&quot;')
  for (const value of ['javascript:alert(1)', '//example.org', 'https://user@example.org']) assert.equal(safeUrl(value), '')
  for (const [file] of templates) {
    assert.ok(html.includes('href="templates/' + file + '" download'))
    assert.ok((await read('docs/templates/' + file)).length > 100)
  }
  assert.match(await read('docs/sitemap.xml'), /<loc>https:\/\/mr-arbab\.github\.io\/customer-acquisition-toolkit\/<\/loc>/)
  assert.match(await read('skills/customer-acquisition/SKILL.md'), /^---\nname: customer-acquisition\ndescription: [^\n]+\n---/)
})
