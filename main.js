import Alpine from 'https://cdn.jsdelivr.net/npm/alpinejs@3.15.11/dist/module.esm.js'
import screensPlugin from 'https://cdn.jsdelivr.net/npm/alpine-screens@1.0.2/dist/index.js'
import { CHANNELS, CHANNEL_MAX, scoreChannels, toHex, rgbToHex, parseHexPair, randomColor } from './color.js'

const ROUND_MAX = CHANNEL_MAX * 3

/** First label whose threshold the ratio (0–1) reaches. */
const pick = (ratio, labels) => labels.find(([min]) => ratio >= min)[1]

Alpine.data('game', () => ({
  channels: CHANNELS,
  toHex,

  /*** Title Screen ***/
  playerName: '',
  rounds: 5,
  musicOn: true,
  mode: 'classic',

  init() {
    const music = this.$refs.backgroundMusic
    music.volume = 0.5
    this.$watch('musicOn', on => (music.muted = !on))
  },

  /*** Game Screen ***/
  round: 0,
  score: 0,
  phase: 'guess', // 'peek' (memory mode only) | 'guess'
  target: randomColor(),
  guess: { r: 128, g: 128, b: 128 },

  get targetHex() { return rgbToHex(this.target) },
  get guessHex() { return rgbToHex(this.guess) },
  get multiplier() { return this.mode === 'memory' ? 1.5 : 1 },

  startGame(mode) {
    this.mode = mode
    this.score = 0
    this.round = 0

    // if the background music was blocked from autoplaying, start it now
    this.$refs.backgroundMusic.play().catch(() => {})

    this.nextRound()
  },

  nextRound() {
    if (this.round >= this.rounds) return this.endGame()
    this.round++
    this.target = randomColor()
    this.guess = { r: 128, g: 128, b: 128 }
    this.phase = this.mode === 'memory' ? 'peek' : 'guess'
    this.$changeScreen('game')
  },

  typeHex(key, el) {
    const value = parseHexPair(el.value)
    if (value === null) return
    this.guess[key] = value
    // jump to the next channel's box so the full code can be typed in one go
    el.closest('label').nextElementSibling?.querySelector('input[type=text]')?.focus()
  },

  /*** Result Screen ***/
  breakdown: { r: 0, g: 0, b: 0 },
  lastPoints: 0,

  get verdict() {
    const { r, g, b } = this.breakdown
    return pick((r + g + b) / ROUND_MAX, [
      [0.95, 'Bullseye!'],
      [0.8, 'So close!'],
      [0.6, 'Nice eye!'],
      [0.35, 'In the ballpark'],
      [0, 'Whoa, way off!'],
    ])
  },

  submitGuess() {
    this.breakdown = scoreChannels(this.target, this.guess)
    const { r, g, b } = this.breakdown
    this.lastPoints = Math.round((r + g + b) * this.multiplier)
    this.score += this.lastPoints
    this.$changeScreen('result')
  },

  /*** End Screen ***/
  get maxScore() { return Math.round(this.rounds * ROUND_MAX * this.multiplier) },

  get rank() {
    return pick(this.score / this.maxScore, [
      [0.9, 'Color Wizard'],
      [0.75, 'Hex Hero'],
      [0.55, 'Hue Hunter'],
      [0.35, 'Paint Dabbler'],
      [0, 'Crayon Rookie'],
    ])
  },

  endGame() {
    this.$changeScreen('end')
  },

  playAgain() {
    this.startGame(this.mode)
  },
}))

// Allow x-screen, $changeScreen, @screen-enter, and @screen-exit to be used in the app
Alpine.plugin(screensPlugin({ initialScreen: 'title' }))

window.Alpine = Alpine
Alpine.start()
