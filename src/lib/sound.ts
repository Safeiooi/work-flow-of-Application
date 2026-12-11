import { useRef } from 'react'
export function useSound(enabled: boolean, volume: number, hover: boolean) {
  const ctx = useRef<AudioContext>(),
    last = useRef(0)
  return (
    type:
      | 'click'
      | 'tick'
      | 'decision'
      | 'success'
      | 'error'
      | 'hover'
      | 'toggle'
      | 'open'
      | 'close',
    index = 0
  ) => {
    if (
      !enabled ||
      (type === 'hover' && (!hover || performance.now() - last.current < 80))
    )
      return
    if (type === 'hover') last.current = performance.now()
    const a = (ctx.current ??= new AudioContext())
    void a.resume()
    const tones =
      type === 'success'
        ? [440, 554, 660]
        : type === 'decision'
          ? [330, 440]
          : [
              type === 'error'
                ? 125
                : type === 'tick'
                  ? 280 + index * 24
                  : type === 'hover'
                    ? 230
                    : 360
            ]
    tones.forEach((f, i) => {
      const o = a.createOscillator(),
        g = a.createGain(),
        t = a.currentTime + i * 0.09
      o.type = type === 'error' ? 'triangle' : 'sine'
      o.frequency.value = f
      if (type === 'open' || type === 'close')
        o.frequency.exponentialRampToValueAtTime(
          type === 'open' ? 520 : 210,
          t + 0.09
        )
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume * 0.11),
        t + 0.01
      )
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13)
      o.connect(g).connect(a.destination)
      o.start(t)
      o.stop(t + 0.14)
    })
  }
}
