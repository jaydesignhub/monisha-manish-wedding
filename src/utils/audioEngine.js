/**
 * Zero-dependency Web Audio API royal ambient synthesizer.
 * Creates a gentle, meditative Indian tanpura-inspired drone (Sa-Pa) with soft plucked
 * pentatonic temple chimes so background music works gracefully without paid/broken MP3 URLs.
 */

class RoyalAmbientEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.oscillators = []
    this.chimeTimer = null
    this.isPlaying = false
    this.volume = 0.35
  }

  start(volume = 0.35) {
    this.volume = volume
    if (this.isPlaying) {
      this.setVolume(volume)
      return
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    this.ctx = new AudioCtx()
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)
    this.masterGain.gain.exponentialRampToValueAtTime(
      Math.max(0.02, volume * 0.22),
      this.ctx.currentTime + 2.2
    )
    this.masterGain.connect(this.ctx.destination)

    // Warm low-pass filter for silky classical warmth
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(520, this.ctx.currentTime)
    filter.connect(this.masterGain)

    // Tanpura drone frequencies in D (Sa = D3, Pa = A3, Sa = D4)
    const freqs = [146.83, 220.0, 293.66]
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = idx === 0 ? 'sine' : 'triangle'
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)

      // Subtle slow breathing shimmer
      const lfo = this.ctx.createOscillator()
      const lfoGain = this.ctx.createGain()
      lfo.frequency.setValueAtTime(0.11 + idx * 0.04, this.ctx.currentTime)
      lfoGain.gain.setValueAtTime(idx === 0 ? 0.08 : 0.03, this.ctx.currentTime)
      gain.gain.setValueAtTime(idx === 0 ? 0.26 : 0.12, this.ctx.currentTime)
      lfo.connect(lfoGain)
      lfoGain.connect(gain.gain)
      lfo.start()

      osc.connect(gain)
      gain.connect(filter)
      osc.start()
      this.oscillators.push(osc, lfo)
    })

    // Gentle Bhupali / pentatonic flute-bell notes (Sa Re Ga Pa Dha)
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]
    let step = 0
    const playChime = () => {
      if (!this.ctx || !this.isPlaying) return
      const now = this.ctx.currentTime
      const noteFreq = scale[[0, 2, 3, 4, 3, 1, 5, 3][step % 8]]
      step += 1

      const osc = this.ctx.createOscillator()
      const noteGain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(noteFreq, now)

      noteGain.gain.setValueAtTime(0.0001, now)
      noteGain.gain.exponentialRampToValueAtTime(0.16, now + 0.35)
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.6)

      osc.connect(noteGain)
      noteGain.connect(this.masterGain)
      osc.start(now)
      osc.stop(now + 3.8)
    }

    this.isPlaying = true
    playChime()
    this.chimeTimer = setInterval(playChime, 4200)
  }

  setVolume(volume) {
    this.volume = volume
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.001, volume * 0.22),
        this.ctx.currentTime,
        0.15
      )
    }
  }

  stop() {
    this.isPlaying = false
    if (this.chimeTimer) {
      clearInterval(this.chimeTimer)
      this.chimeTimer = null
    }
    this.oscillators.forEach((osc) => {
      try {
        osc.stop()
      } catch {
        // already stopped
      }
    })
    this.oscillators = []
    if (this.ctx) {
      this.ctx.close().catch(() => {})
      this.ctx = null
    }
    this.masterGain = null
  }
}

export const ambientEngine = new RoyalAmbientEngine()
