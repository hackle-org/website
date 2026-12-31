import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createTranslator } from 'next-intl'

function read(code) {
  return JSON.parse(readFileSync(new URL('../public/locales/' + code + '/common.json', import.meta.url)))
}

function flatten(messages, prefix = '') {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === 'string'
      ? [[prefix + key, value]]
      : flatten(value, prefix + key + '.')
  )
}

const reference = flatten(read('es'))
for (const [code, locale] of Object.entries({ es: 'es', en: 'en', ll: 'ast' })) {
  test(code + ' has complete, valid ICU messages', () => {
    const messages = read(code)
    const t = createTranslator({ locale, messages, onError(error) { throw error } })
    const entries = new Map(flatten(messages))
    assert.equal(entries.size, reference.length)
    for (const [key, source] of reference) {
      const value = entries.get(key)
      assert.ok(value?.trim(), key)
      const tags = text => [...text.matchAll(/<(\w+)>/g)].map(match => match[1]).sort()
      assert.deepEqual(tags(value), tags(source), key)
      const handlers = Object.fromEntries(tags(source).map(tag => [tag, chunks => chunks]))
      if (key === 'editionCarousel.position') {
        for (const count of [1, 2]) {
          assert.match(t(key, { name: 'Example', current: 1, count }), /Example/)
        }
      } else if (key === 'patrocinio.contact') {
        assert.ok(t(key, { email: 'test@example.org' }).includes('test@example.org'))
      } else if (key === 'marca.downloadLogo') {
        assert.match(t(key, { color: 'Magenta' }), /Magenta/)
      } else {
        t.rich(key, handlers)
      }
    }
  })
}
