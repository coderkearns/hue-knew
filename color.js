// Pure color + scoring helpers (no DOM), so they can be tested with `node --test`.

export const CHANNEL_MAX = 333

export const CHANNELS = [
  { key: 'r', name: 'Red', max: '#ff0000', rgb: v => `rgb(${v},0,0)` },
  { key: 'g', name: 'Green', max: '#00ff00', rgb: v => `rgb(0,${v},0)` },
  { key: 'b', name: 'Blue', max: '#0000ff', rgb: v => `rgb(0,0,${v})` },
]

/** 0–333 for one channel: full points when exact, cubed so only near misses score well. */
export function channelScore(actual, guess) {
  const closeness = 1 - Math.abs(actual - guess) / 255
  return Math.round(CHANNEL_MAX * closeness ** 3)
}

/** Per-channel points, e.g. { r: 333, g: 120, b: 0 }. */
export const scoreChannels = (actual, guess) => ({
  r: channelScore(actual.r, guess.r),
  g: channelScore(actual.g, guess.g),
  b: channelScore(actual.b, guess.b),
})

export const toHex = v => v.toString(16).padStart(2, '0').toUpperCase()

export const rgbToHex = ({ r, g, b }) => `#${toHex(r)}${toHex(g)}${toHex(b)}`

/** Parses a two-digit hex pair like "a3"; null when incomplete or invalid. */
export const parseHexPair = s => (/^[0-9a-f]{2}$/i.test(s) ? parseInt(s, 16) : null)

const randomChannel = () => Math.floor(Math.random() * 256)

export const randomColor = () => ({ r: randomChannel(), g: randomChannel(), b: randomChannel() })
