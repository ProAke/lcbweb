import assert from 'node:assert/strict'
import { resolveMedia, PLACEHOLDER_IMAGE } from '../utils/media.js'
assert.equal(resolveMedia('/images/hero.jpg'), PLACEHOLDER_IMAGE)
assert.equal(resolveMedia('/images/cockpit/a.png','https://cdn.example.com/lcb/'),'https://cdn.example.com/lcb/cockpit/a.png')
assert.equal(resolveMedia('/images/hero.jpg','/media'),'/media/hero.jpg')
assert.equal(resolveMedia('/images/../secret','https://cdn.example.com'),PLACEHOLDER_IMAGE)
assert.equal(resolveMedia('/images/a.jpg','//evil.test'),PLACEHOLDER_IMAGE)
assert.equal(resolveMedia('/api/media/file.jpg',''),'/api/media/file.jpg')
assert.equal(resolveMedia('https://example.com/a.jpg',''),'https://example.com/a.jpg')
console.log('Media URL tests passed.')
