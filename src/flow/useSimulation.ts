import { useState, useEffect, useRef } from 'react'
import { get, first } from '../data/workflow'
import { L } from '../lib/i18n'
type Run = {
  path: string[]
  times: string[]
  phase: 'idle' | 'play' | 'pause' | 'decision' | 'done'
  progress: number
  target: string | null
}
const stamp = () =>
  new Date().toLocaleTimeString(L('th-TH', 'en-GB'), {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
const initial = (): Run => ({
  path: [],
  times: [],
  phase: 'idle',
  progress: 0,
  target: null
})
export function useSimulation(speed: number, auto: boolean) {
  const [run, set] = useState<Run>(initial),
    current = get(run.path.at(-1) ?? first.id)
  function arrive(r: Run, id: string, play: boolean): Run {
    const s = get(id),
      n =
        s.next.length === 1
          ? s.next[0]
          : auto
            ? s.next[Math.floor(Math.random() * s.next.length)]
            : undefined
    return {
      path: [...r.path, id],
      times: [...r.times, stamp()],
      phase: !s.next.length
        ? 'done'
        : !n
          ? 'decision'
          : play
            ? 'play'
            : 'pause',
      target: n?.to ?? null,
      progress: 0
    }
  }
  const latest = useRef(arrive)
  latest.current = arrive
  useEffect(() => {
    if (run.phase !== 'play') return
    let prev = performance.now(),
      frame = 0
    function tick(now: number) {
      const delta = (Math.min(now - prev, 120) * speed) / 1500
      prev = now
      set((r) =>
        r.phase !== 'play'
          ? r
          : r.progress + delta >= 1 && r.target
            ? latest.current(r, r.target, true)
            : { ...r, progress: r.progress + delta }
      )
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run.phase, speed])
  const start = (id = first.id) => set(arrive(initial(), id, true))
  return {
    run,
    current,
    start,
    reset: () => set(initial()),
    toggle: () => {
      if (run.phase === 'idle' || run.phase === 'done') start()
      else set((r) => ({ ...r, phase: r.phase === 'play' ? 'pause' : 'play' }))
    },
    step: () =>
      set((r) =>
        r.phase === 'idle' || r.phase === 'done'
          ? arrive(initial(), first.id, false)
          : r.target
            ? arrive(r, r.target, false)
            : r
      ),
    choose: (id: string) =>
      set((r) => ({ ...r, target: id, phase: 'play', progress: 0 })),
    pause: () => set((r) => (r.phase === 'play' ? { ...r, phase: 'pause' } : r))
  }
}
