import { useState, useMemo, useEffect, useRef } from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  MiniMap,
  Background,
  Handle,
  Position,
  useReactFlow,
  BaseEdge,
  getSmoothStepPath,
  getNodesBounds,
  getViewportForBounds,
  EdgeLabelRenderer,
  type EdgeProps,
  type NodeProps,
  type Node,
  type Edge,
  ControlButton,
  Controls
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import dagre from '@dagrejs/dagre'
import { steps, roles, get, type Step } from '../data/workflow'
import { Glyph } from '../assets/illustrations/FlowArt'
import { ImageDown } from 'lucide-react'
import { L } from '../lib/i18n'
type D = {
  step: Step
  vertical: boolean
  active: boolean
  open: (id: string) => void
}
function Card({ data: d }: NodeProps<Node<D>>) {
  return (
    <button
      className={'graph-card ' + d.step.type + (d.active ? ' active' : '')}
      onClick={() => d.open(d.step.id)}
    >
      <Handle
        type="target"
        position={d.vertical ? Position.Top : Position.Left}
      />
      <Glyph type={d.step.type} />
      <span>{d.step.title}</span>
      <Handle
        type="source"
        position={d.vertical ? Position.Bottom : Position.Right}
      />
    </button>
  )
}
function Lane({ data }: NodeProps) {
  return <div className="lane">{String(data.label)}</div>
}
const nodeTypes = { card: Card, lane: Lane }
type Packet = { amount: number; reduced: boolean; live: boolean }
function Wire(p: EdgeProps<Edge<Packet>>) {
  const [d, x, y] = getSmoothStepPath(p),
    ref = useRef<SVGPathElement>(null),
    a = p.data
  const point =
    ref.current && a?.live
      ? ref.current.getPointAtLength(
          ref.current.getTotalLength() * (a.reduced ? 0 : a.amount)
        )
      : null
  return (
    <>
      <BaseEdge path={d} style={p.style} />
      <path ref={ref} d={d} fill="none" stroke="none" />
      {point && <circle cx={point.x} cy={point.y} r="7" fill="var(--accent)" />}
      {p.label && (
        <EdgeLabelRenderer>
          <span
            className="edge-label"
            style={{
              transform:
                'translate(-50%, -50%) translate(' + x + 'px,' + y + 'px)'
            }}
          >
            {p.label}
          </span>
        </EdgeLabelRenderer>
      )}
    </>
  )
}
const edgeTypes = { wire: Wire }
function layout(vertical: boolean) {
  const g = new dagre.graphlib.Graph()
    .setGraph({ rankdir: vertical ? 'TB' : 'LR' })
    .setDefaultEdgeLabel(() => ({}))
  steps.forEach((s) => g.setNode(s.id, { width: 164, height: 54 }))
  steps.forEach((s) => s.next.forEach((n) => g.setEdge(s.id, n.to)))
  dagre.layout(g)
  const axis = (id: string) => (vertical ? g.node(id).y : g.node(id).x)
  const ranks = [...new Set(steps.map((s) => axis(s.id)))].sort((a, b) => a - b)
  const counts = new Map<string, number>()
  const pos = steps.map((s) => {
    const rank = ranks.indexOf(axis(s.id)),
      lane = roles.indexOf(s.role),
      key = rank + '/' + lane,
      slot = counts.get(key) || 0
    counts.set(key, slot + 1)
    return { rank, lane, slot }
  })
  const width = vertical ? 202 : 110,
    offsets = roles.map((_, i) =>
      roles
        .slice(0, i)
        .reduce(
          (sum, __, j) =>
            sum +
            width *
              (1 +
                Math.max(
                  0,
                  ...pos.filter((p) => p.lane === j).map((p) => p.slot)
                )),
          0
        )
    )
  return {
    points: pos.map((p) =>
      vertical
        ? { x: offsets[p.lane] + p.slot * width + 16, y: p.rank * 130 + 52 }
        : { x: p.rank * 220 + 118, y: offsets[p.lane] + p.slot * width + 35 }
    ),
    lanes: roles.map((r, i) => ({
      id: 'lane-' + i,
      type: 'lane',
      position: vertical ? { x: offsets[i], y: 0 } : { x: 0, y: offsets[i] },
      data: { label: r },
      style: {
        width: vertical ? width : ranks.length * 220 + 110,
        height: vertical ? ranks.length * 130 + 100 : width
      },
      zIndex: -2,
      selectable: false,
      focusable: false
    }))
  }
}
type Props = {
  vertical: boolean
  mobile: boolean
  active: string
  target: string | null
  amount: number
  reduced: boolean
  focus: string
  open: (id: string) => void
  notify: (s: string) => void
}
function Canvas(p: Props) {
  const rf = useReactFlow(),
    root = useRef<HTMLDivElement>(null),
    [hover, setHover] = useState(''),
    geo = useMemo(() => layout(p.vertical), [p.vertical])
  useEffect(() => {
    const t = setTimeout(() => {
      if (p.focus) {
        const n = rf.getNode(p.focus)
        if (n)
          void rf.setCenter(n.position.x + 80, n.position.y + 26, {
            zoom: 0.95
          })
      } else {
        const n = rf.getNode(steps[0].id)
        if (n && p.mobile)
          void rf.setCenter(n.position.x + 110, n.position.y + 160, { zoom: 1 })
        else if (n)
          void rf.setViewport({
            x: 18,
            y: 18,
            zoom: Math.min(1, (root.current?.clientHeight || 490) / 475)
          })
      }
    }, 80)
    return () => clearTimeout(t)
  }, [p.vertical, p.focus, rf])
  useEffect(() => {
    if (!p.active) return
    const n = rf.getNode(p.active)
    if (n)
      void rf.setCenter(n.position.x + 82, n.position.y + 28, {
        zoom: p.mobile ? 1 : 0.95,
        duration: p.reduced ? 0 : 220
      })
  }, [p.active, p.mobile, p.reduced, rf])
  const visible = useMemo(() => {
    const found = new Set<string>()
    function visit(id: string, back: boolean, seen = new Set<string>()) {
      if (seen.has(id)) return
      seen.add(id)
      found.add(id)
      ;(back
        ? steps.filter((s) => s.next.some((n) => n.to === id)).map((s) => s.id)
        : get(id).next.map((n) => n.to)
      ).forEach((k) => visit(k, back, seen))
    }
    if (hover) {
      visit(hover, true)
      visit(hover, false)
    }
    return found
  }, [hover])
  const nodes = useMemo(
    () => [
      ...geo.lanes,
      ...steps.map((s, i) => ({
        id: s.id,
        type: 'card',
        position: geo.points[i],
        data: {
          step: s,
          vertical: p.vertical,
          active: p.active === s.id,
          open: p.open
        },
        style: { opacity: hover && !visible.has(s.id) ? 0.28 : 1 },
        focusable: false
      }))
    ],
    [geo, p.vertical, p.active, p.open, hover, visible]
  )
  const edges = steps.flatMap((s) =>
    s.next.map((n) => ({
      id: s.id + '-' + n.to,
      source: s.id,
      target: n.to,
      type: 'wire',
      label: n.label,
      data: {
        amount: p.amount,
        reduced: p.reduced,
        live: p.active === s.id && p.target === n.to
      },
      style: {
        stroke: 'var(--line)',
        strokeWidth: 1.5,
        opacity: hover && (!visible.has(s.id) || !visible.has(n.to)) ? 0.16 : 1,
        strokeDasharray: '5 4'
      }
    }))
  )
  async function png() {
    try {
      const { toPng } = await import('html-to-image')
      const view = root.current!.querySelector<HTMLElement>(
          '.react-flow__viewport'
        )!,
        bounds = getNodesBounds(rf.getNodes()),
        w = Math.ceil(bounds.width + 80),
        h = Math.ceil(bounds.height + 80),
        v = getViewportForBounds(bounds, w, h, 0.05, 3, 0.05)
      const a = document.createElement('a')
      a.download = 'workflow.png'
      a.href = await toPng(view, {
        width: w,
        height: h,
        pixelRatio: 1,
        backgroundColor: getComputedStyle(document.body).backgroundColor,
        style: {
          width: w + 'px',
          height: h + 'px',
          transform:
            'translate(' + v.x + 'px,' + v.y + 'px) scale(' + v.zoom + ')'
        }
      })
      a.click()
      p.notify(L('บันทึกภาพแผนผังแล้ว', 'Diagram image saved'))
    } catch {
      p.notify(L('บันทึกภาพไม่สำเร็จ กรุณาลองอีกครั้ง', 'Could not save the image. Please try again.'))
    }
  }
  return (
    <div className="canvas" ref={root}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        edgesFocusable={false}
        minZoom={0.08}
        fitView
        onNodeMouseEnter={(_, n) => setHover(n.type === 'card' ? n.id : '')}
        onNodeMouseLeave={() => setHover('')}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="var(--grid)" gap={20} />
        <Controls showInteractive={false} aria-label={L('เครื่องมือแผนผัง', 'Diagram tools')}>
          <ControlButton title={L('บันทึก PNG', 'Save PNG')} aria-label={L('บันทึก PNG', 'Save PNG')} onClick={png}>
            <ImageDown />
          </ControlButton>
        </Controls>
        {!p.mobile && (
          <MiniMap
            pannable
            zoomable
            nodeColor="var(--line)"
            maskColor="var(--mask)"
          />
        )}
      </ReactFlow>
    </div>
  )
}
export default function WorkflowCanvas(p: Props) {
  return (
    <ReactFlowProvider>
      <Canvas {...p} />
    </ReactFlowProvider>
  )
}
