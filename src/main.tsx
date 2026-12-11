import { lazy, Suspense, useState, useEffect, useCallback, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Settings,
  HelpCircle,
  ChevronDown
} from 'lucide-react'
import '@fontsource/prompt/thai-600.css'
import '@fontsource/prompt/latin-600.css'
import '@fontsource/sarabun/thai-400.css'
import '@fontsource/sarabun/thai-700.css'
import '@fontsource/sarabun/latin-400.css'
import {
  app,
  steps,
  roles,
  get,
  first,
  kindLabel,
  faq,
  pathTime,
  statuses
} from './data/workflow'
import { Mini, Glyph } from './assets/illustrations/FlowArt'
const Modal = lazy(() =>
  import('./components/Modal').then((m) => ({ default: m.Modal }))
)
import { Reading } from './sections/Reading'
import { Licenses, Sources } from './sections/Licenses'
import { useSimulation } from './flow/useSimulation'
import { useSound } from './lib/sound'
import css from './page.module.css'
import './theme.css'
const Canvas = lazy(() => import('./flow/WorkflowCanvas'))
function pref<T>(key: string, value: T) {
  try {
    return (
      JSON.parse(localStorage.getItem('wf-' + key) ?? 'null') ?? (value as T)
    )
  } catch {
    return value
  }
}
function usePref<T>(key: string, initial: T): [T, (v: T) => void] {
  const [v, set] = useState<T>(() => pref(key, initial))
  return [
    v,
    (n) => {
      set(n)
      localStorage.setItem('wf-' + key, JSON.stringify(n))
    }
  ]
}
function media(query: string) {
  const [v, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const m = matchMedia(query),
      update = () => set(m.matches)
    m.addEventListener('change', update)
    return () => m.removeEventListener('change', update)
  }, [query])
  return v
}
function Stats({ reduced }: { reduced: boolean }) {
  const [fraction, set] = useState(reduced ? 1 : 0)
  useEffect(() => {
    if (reduced) {
      set(1)
      return
    }
    const t = performance.now()
    let frame = 0
    function draw(n: number) {
      const f = Math.min(1, (n - t) / 450)
      set(f)
      if (f < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [reduced])
  return (
    <dl className="stats">
      {[
        [steps.length, 'ขั้นตอน'],
        [roles.length, 'ผู้ยื่นและหน่วยงาน'],
        [steps.filter((s) => s.type === 'decision').length, 'จุดตัดสินใจ'],
        [pathTime(), 'วินาทีจำลอง เส้นทางยาวสุด']
      ].map(([v, k]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{Math.round(Number(v) * fraction)}</dd>
        </div>
      ))}
    </dl>
  )
}
function App() {
  const mobile = media('(max-width:700px)'),
    systemReduced = media('(prefers-reduced-motion:reduce)')
  const [theme, setTheme] = useState(
      document.documentElement.dataset.theme || 'light'
    ),
    [sound, setSound] = usePref('sound', false),
    [volume, setVolume] = usePref('volume', 0.4),
    [hover, setHover] = usePref('hover', false),
    [motion, setMotion] = usePref('motion', 'system'),
    [layout, setLayout] = usePref('layout', 'auto'),
    [hint, setHint] = usePref('hint', true)
  const reduced = motion === 'reduce' || (motion === 'system' && systemReduced),
    vertical = layout === 'TB' || (layout === 'auto' && mobile)
  const [speed, setSpeed] = useState(1),
    [auto, setAuto] = useState(false),
    [list, setList] = useState(false),
    [modal, setModal] = useState(''),
    [id, setId] = useState(first.id),
    [focus, setFocus] = useState(''),
    [tour, setTour] = useState(0),
    [toast, setToast] = useState(''),
    [loaded, setLoaded] = useState(false)
  const timer = useRef(0),
    beep = useSound(sound, volume, hover),
    sim = useSimulation(speed, auto),
    { run, current } = sim
  const notify = useCallback((s: string) => {
    setToast(s)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(''), 2400)
  }, [])
  const open = useCallback((id: string) => {
    setId(id)
    setFocus(id)
    setModal('step')
    history.replaceState(null, '', '#step=' + id)
  }, [])
  function close() {
    beep('close')
    setModal('')
    if (location.hash.startsWith('#step='))
      history.replaceState(null, '', '#diagram')
  }
  function changeTheme(v: string) {
    setTheme(v)
    localStorage.setItem('wf-theme', v)
    document.documentElement.dataset.theme = v
    beep('toggle')
  }
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduce' : 'full'
  }, [reduced])
  useEffect(() => {
    const handle = () => {
      if (/^#(krapao|hop-|level-|route-title)/.test(location.hash)) {
        location.replace('/order.html' + location.search + location.hash)
        return
      }
      if (['#diagram', '#walk', '#faq', '#top'].includes(location.hash)) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView()
        if (location.hash === '#diagram') setLoaded(true)
      }
      if (location.hash.startsWith('#step=')) {
        const id = location.hash.slice(6)
        if (get(id)) {
          setLoaded(true)
          open(id)
          document.getElementById('diagram')?.scrollIntoView()
        }
      }
    }
    handle()
    window.addEventListener('hashchange', handle)
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setLoaded(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px' }
    )
    io.observe(document.querySelector('.canvas')!)
    const scroll = () =>
      document.documentElement.style.setProperty(
        '--scroll',
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight)
        )
      )
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', handle)
      window.removeEventListener('scroll', scroll)
    }
  }, [open])
  useEffect(() => {
    if (!run.path.length) return
    if (run.phase === 'done') {
      beep(
        statuses.some((s) => s.color === 'error' && s.from.includes(current.id))
          ? 'error'
          : 'success'
      )
      setModal('done')
    } else if (run.phase === 'decision') {
      beep('decision')
      setModal('decision')
    } else beep('tick', run.path.length)
  }, [
    run.path.length,
    run.path[0],
    run.phase === 'done',
    run.phase === 'decision'
  ])
  function begin(id = first.id) {
    close()
    setLoaded(true)
    sim.start(id)
    document.getElementById('diagram')?.scrollIntoView()
  }
  function toggle() {
    if (run.phase === 'decision') setModal('decision')
    else sim.toggle()
  }
  const s = get(id),
    decisions = current.next,
    elapsed = run.path.reduce((v, k) => v + (get(k).seconds || 0), 0)
  return (
    <div
      className={css.page}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button,a,summary')) beep('click')
      }}
      onPointerOver={(e) => {
        if ((e.target as HTMLElement).closest('button')) beep('hover')
      }}
    >
      <header className="bar">
        <a className="brand" href="#top">
          <img src="/assets/hotel/icons/license.svg" width="23" height="23" alt="" />
          <span>
            {app.name}
            <small>{app.disclaimer}</small>
          </span>
        </a>
        <nav>
          <a href="#licenses">ใบอนุญาต</a>
          <a href="#diagram">แผนผัง</a>
          <a href="#walk">ทีละขั้น</a>
          {faq.length > 0 && <a href="#faq">คำถาม</a>}
        </nav>
        <div className="tools">
          <button
            aria-label="สลับธีม"
            onClick={() => changeTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
          <button
            aria-label="สลับเสียง"
            aria-pressed={sound}
            onClick={() => setSound(!sound)}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button aria-label="ตั้งค่า" onClick={() => setModal('settings')}>
            <Settings />
          </button>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <h1>
              {app.title}
              <span>{app.subtitle}</span>
            </h1>
            <p>{app.intro}</p>
            <div className="actions">
              <a className="primary" href="#licenses">
                ดูตารางใบอนุญาต <ChevronDown size={16} />
              </a>
              <button onClick={() => begin()}>
                <Play size={16} />
                จำลองเส้นทางคัดกรอง
              </button>
            </div>
          </div>
          <figure className="order-slip">
            <figcaption>
              แฟ้มโครงการ <b>{app.sample.order}</b>
            </figcaption>
            <Mini animate={!reduced} />
            <img className="workflow-visual" width="800" height="480" src="/assets/hotel/illustrations/one-stop.svg" alt="ระบบกลางเชื่อมผู้ยื่นและเอกสารกับช่องทางโรงแรม ท้องถิ่น และสปา" />
            <div className="slip-total">
              <span>{app.sample.item}</span>
              <strong>{app.sample.amount}</strong>
            </div>
          </figure>
        </section>
        <Stats reduced={reduced} />
        <Licenses />
        <section id="diagram">
          <div className="section-head">
            <div>
              <h2>เส้นทางคัดกรองและส่งต่อคำขอ</h2>
              <p>แต่ละเลนคือหน่วยงาน · เลือกจุดเพื่อดูว่าใครรับข้อมูลอะไรและส่งผลอะไรต่อ ในระบบจริงคำขอย่อยเดินคู่ขนาน แผนผังเรียงไว้ให้อ่านทีละเรื่อง</p>
            </div>
            <div className="actions">
              <button onClick={() => setList(!list)}>
                {list ? 'ดูแผนผัง' : 'ดูแบบรายการ'}
              </button>
              <button
                aria-label="วิธีใช้แผนผัง"
                onClick={() => {
                  setTour(0)
                  setModal('tour')
                }}
              >
                <HelpCircle />
              </button>
            </div>
          </div>
          {hint && (
            <button className="hint" onClick={() => setHint(false)}>
              คลิกที่ขั้นตอนเพื่อดูรายละเอียด　×
            </button>
          )}
          {list ? (
            <ol className="graph-list">
              {steps.map((s) => (
                <li key={s.id}>
                  <button onClick={() => open(s.id)}>
                    <Glyph type={s.type} />
                    {s.title} · {s.role}
                  </button>
                </li>
              ))}
            </ol>
          ) : loaded ? (
            <Suspense fallback={<p>กำลังเปิดแผนผัง…</p>}>
              <Canvas
                vertical={vertical}
                mobile={mobile}
                active={run.path.at(-1) || ''}
                target={run.target}
                amount={run.progress}
                reduced={reduced}
                focus={focus}
                open={open}
                notify={notify}
              />
            </Suspense>
          ) : (
            <div className="canvas" />
          )}
          <div className="sim">
            <div className="controls">
              <button className="primary" onClick={toggle}>
                {run.phase === 'play' ? <Pause /> : <Play />}
                {run.phase === 'play' ? 'หยุด' : 'จำลอง'}
              </button>
              <button
                onClick={() =>
                  run.phase === 'decision' ? setModal('decision') : sim.step()
                }
              >
                <StepForward />
                ทีละขั้น
              </button>
              <button
                onClick={() => {
                  sim.reset()
                  setFocus('')
                }}
              >
                <RotateCcw />
                เริ่มใหม่
              </button>
              <label>
                ความเร็ว{' '}
                <select
                  value={speed}
                  onChange={(e) => setSpeed(+e.target.value)}
                >
                  {[0.5, 1, 1.5, 2].map((v) => (
                    <option key={v} value={v}>
                      {v}×
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={auto}
                  onChange={(e) => setAuto(e.target.checked)}
                />{' '}
                สุ่มผลที่จุดตัดสินใจ
              </label>
            </div>
            <progress
              aria-label="ความคืบหน้าเส้นทางจำลอง"
              value={
                run.phase === 'done'
                  ? 1
                  : Math.min(
                      0.99,
                      (elapsed + (current.seconds || 0) * run.progress) /
                        (pathTime() || 1)
                    )
              }
              max={1}
            />
            <div className="log">
              <h3>บันทึกการเดินทาง</h3>
              {run.path.length ? (
                <ol>
                  {run.path.map((k, i) => (
                    <li key={i}>
                      <time>{run.times[i]}</time>　{get(k).role} ·{' '}
                      {get(k).title}
                    </li>
                  ))}
                </ol>
              ) : (
                <p>
                  <Glyph type="start" /> กดจำลองเพื่อเริ่มติดตามคำขอ
                </p>
              )}
            </div>
          </div>
        </section>
        <Reading open={open} />
        <section>
          <h2>อ่านต่อ</h2>
          <div className="actions">
            <a href="/order.html#overview">ขั้นตอนการขออนุญาต As-Is / To-Be</a>
            <a href="/lesson.html">ข้อกำหนดและสถานะ 28 เหตุการณ์</a>
            <a href="/atlas.html">ทดลองประเมินใบอนุญาต</a>
          </div>
        </section>
        <Sources />
      </main>
      <footer>
        {app.name} · {app.disclaimer} · ข้อมูลอ้างอิง ณ 11 ธ.ค. 2569 · <a href={app.repo}>GitHub / Safeiooi</a>
      </footer>
      {modal && (
        <Suspense fallback={null}>
          <Modal
            reduced={reduced}
            close={close}
            title={
              modal === 'step'
                ? s.title
                : modal === 'done'
                  ? 'จบการจำลอง'
                  : modal === 'decision'
                    ? current.title
                    : modal === 'tour'
                      ? 'วิธีอ่านแผนผัง'
                      : 'ตั้งค่าการอ่าน'
            }
          >
            {modal === 'settings' && (
              <div className="settings">
                <label>
                  ธีม
                  <select
                    value={theme}
                    onChange={(e) => changeTheme(e.target.value)}
                  >
                    <option value="light">สว่าง</option>
                    <option value="dark">มืด</option>
                  </select>
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={sound}
                    onChange={(e) => setSound(e.target.checked)}
                  />{' '}
                  เปิดเสียง
                </label>
                <label>
                  ระดับเสียง
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step=".05"
                    value={volume}
                    onChange={(e) => setVolume(+e.target.value)}
                  />
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={hover}
                    onChange={(e) => setHover(e.target.checked)}
                  />{' '}
                  เสียงเมื่อชี้ปุ่ม
                </label>
                <label>
                  การเคลื่อนไหว
                  <select
                    value={motion}
                    onChange={(e) => setMotion(e.target.value)}
                  >
                    <option value="system">ตามอุปกรณ์</option>
                    <option value="reduce">ลดการเคลื่อนไหว</option>
                    <option value="full">เต็มรูปแบบ</option>
                  </select>
                </label>
                <label>
                  ทิศทางแผนผัง
                  <select
                    value={layout}
                    onChange={(e) => setLayout(e.target.value)}
                  >
                    <option value="auto">ตามขนาดหน้าจอ</option>
                    <option value="LR">ซ้ายไปขวา</option>
                    <option value="TB">บนลงล่าง</option>
                  </select>
                </label>
              </div>
            )}
            {modal === 'step' && (
              <>
                <p>
                  {s.role} · {kindLabel[s.type]} · {s.durationLabel}
                </p>
                <p>{s.description}</p>
                <dl className="io">
                  <dt>ข้อมูลที่รับ</dt>
                  <dd>{s.inputs?.join(', ')}</dd>
                  <dt>ข้อมูลที่ส่ง</dt>
                  <dd>{s.outputs?.join(', ')}</dd>
                </dl>
                {[
                  [
                    'ขั้นก่อนหน้า',
                    steps.filter((k) => k.next.some((n) => n.to === id))
                  ],
                  ['ขั้นถัดไป', s.next.map((n) => get(n.to))]
                ].map(
                  ([label, items]) =>
                    (items as typeof steps).length > 0 && (
                      <div key={String(label)}>
                        <strong>{String(label)}</strong>
                        <div className="actions">
                          {(items as typeof steps).map((k) => (
                            <button key={k.id} onClick={() => open(k.id)}>
                              {k.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                )}
                <div className="actions">
                  <button className="primary" onClick={() => begin(id)}>
                    จำลองจากขั้นนี้
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(location.href)
                        notify('คัดลอกลิงก์ขั้นตอนแล้ว')
                      } catch {
                        notify('คัดลอกลิงก์จากแถบที่อยู่ได้')
                      }
                    }}
                  >
                    คัดลอกลิงก์
                  </button>
                </div>
              </>
            )}
            {modal === 'decision' && (
              <>
                <p>{current.description}</p>
                <div className="actions">
                  {decisions.map((n) => (
                    <button
                      key={n.to}
                      onClick={() => {
                        close()
                        sim.choose(n.to)
                      }}
                    >
                      {n.label || get(n.to).title}
                    </button>
                  ))}
                </div>
              </>
            )}
            {modal === 'done' && (
              <>
                <Glyph type="end" size={36} />
                <p>{current.description}</p>
                <p>
                  {elapsed} วินาทีจำลอง · {run.path.length} ขั้น
                </p>
                <ol>
                  {run.path.map((k) => (
                    <li key={k}>{get(k).title}</li>
                  ))}
                </ol>
                <button onClick={() => begin()}>ดูอีกครั้ง</button>
              </>
            )}
            {modal === 'tour' && (
              <>
                <p>{tour + 1} / 3</p>
                <Mini
                  ids={
                    tour === 2
                      ? steps
                          .filter(
                            (s) =>
                              s.type === 'decision' ||
                              steps.some(
                                (d) =>
                                  d.type === 'decision' &&
                                  d.next.some((n) => n.to === s.id)
                              )
                          )
                          .map((s) => s.id)
                      : steps.slice(0, 3).map((s) => s.id)
                  }
                  active={
                    tour === 2
                      ? steps.find((s) => s.type === 'decision')?.id
                      : steps[tour]?.id
                  }
                />
                <p>
                  {
                    [
                      'แต่ละเลนคือผู้ยื่นหรือหน่วยงาน แตะขั้นตอนเพื่ออ่านข้อมูลเข้าและออก',
                      'กดจำลองเพื่อตามจุดสีไปตามเส้น กดหยุดหรือทีละขั้นเพื่ออ่านบันทึก',
                      'ที่รูปข้าวหลามตัด เลือกผลตรวจอาคารหรือขนาดห้องอาหาร แล้วดูว่าคำขอไปต่อทางใด'
                    ][tour]
                  }
                </p>
                <button
                  onClick={() => (tour < 2 ? setTour(tour + 1) : close())}
                >
                  {tour < 2 ? 'ถัดไป' : 'กลับไปที่แผนผัง'}
                </button>
              </>
            )}
          </Modal>
        </Suspense>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
