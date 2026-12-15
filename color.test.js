// Run with: node --test
import test from 'node:test'
import assert from 'node:assert/strict'
import { channelScore, scoreChannels, rgbToHex, parseHexPair, randomColor } from './color.js'

test('channel score: exact is 333, opposite is 0, closer scores more', () => {
  assert.equal(channelScore(128, 128), 333)
  assert.equal(channelScore(0, 255), 0)
  assert.ok(channelScore(100, 110) > channelScore(100, 140))
  assert.equal(channelScore(10, 40), channelScore(40, 10))
})

test('perfect round scores 999', () => {
  const c = { r: 12, g: 200, b: 99 }
  const s = scoreChannels(c, c)
  assert.equal(s.r + s.g + s.b, 999)
})

test('hex formatting and parsing', () => {
  assert.equal(rgbToHex({ r: 255, g: 0, b: 10 }), '#FF000A')
  assert.equal(parseHexPair('a3'), 163)
  assert.equal(parseHexPair('FF'), 255)
  assert.equal(parseHexPair('f'), null)
  assert.equal(parseHexPair('zz'), null)
})

test('random colors stay in 0–255', () => {
  for (let i = 0; i < 1000; i++) {
    for (const v of Object.values(randomColor())) assert.ok(Number.isInteger(v) && v >= 0 && v <= 255)
  }
})
