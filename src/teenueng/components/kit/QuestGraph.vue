<script setup lang="ts">
// QuestGraph — dependency-free force layout + SVG rendering.
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface QuestGraphNode {
  id: number
  label: string
  group: string
}
export interface QuestGraphEdge {
  source: number | QuestGraphNode
  target: number | QuestGraphNode
}

interface SimNode extends QuestGraphNode {
  x: number
  y: number
  vx: number
  vy: number
  fx: number | null
  fy: number | null
}
interface SimEdge {
  s: SimNode
  t: SimNode
}

const props = withDefaults(
  defineProps<{
    nodes: QuestGraphNode[]
    edges: QuestGraphEdge[]
    colors?: Record<string, string>
    height?: number
    framed?: boolean
  }>(),
  { height: 560, framed: true },
)
const emit = defineEmits<{ select: [node: QuestGraphNode] }>()

const DEFAULT_COLORS = ['#000000', '#3f3f46', '#71717a', '#a1a1aa', '#18181b', '#52525b', '#a3a3a3', '#27272a']

const svgEl = ref<SVGSVGElement | null>(null)
const width = ref(800)
const simNodes = ref<SimNode[]>([])
const simEdges = ref<SimEdge[]>([])
const hovered = ref<SimNode | null>(null)
const selected = ref<SimNode | null>(null)

let raf = 0
let alpha = 1
let dragging = false

function colorFor(group: string): string {
  if (props.colors?.[group]) return props.colors[group]
  const groups = [...new Set(props.nodes.map((n) => n.group))]
  return DEFAULT_COLORS[Math.max(0, groups.indexOf(group)) % DEFAULT_COLORS.length]
}

function build() {
  const w = svgEl.value?.clientWidth || 800
  width.value = w
  const total = Math.max(1, props.nodes.length)
  const radius = Math.max(60, Math.min(w, props.height) / 3)
  simNodes.value = props.nodes.map((node, i) => {
    const angle = (i / total) * Math.PI * 2
    return {
      ...node,
      x: w / 2 + Math.cos(angle) * radius,
      y: props.height / 2 + Math.sin(angle) * radius,
      vx: 0,
      vy: 0,
      fx: null,
      fy: null,
    }
  })
  const byId = new Map(simNodes.value.map((n) => [n.id, n]))
  simEdges.value = props.edges
    .map((e) => {
      const s = typeof e.source === 'number' ? byId.get(e.source) : byId.get(e.source.id)
      const t = typeof e.target === 'number' ? byId.get(e.target) : byId.get(e.target.id)
      return s && t ? { s, t } : null
    })
    .filter((e): e is SimEdge => e !== null)
  alpha = 1
  start()
}

function tick() {
  const w = width.value
  const h = props.height
  const list = simNodes.value
  const n = list.length
  for (let i = 0; i < n; i++) {
    const a = list[i]
    for (let j = i + 1; j < n; j++) {
      const b = list[j]
      let dx = b.x - a.x
      let dy = b.y - a.y
      let d2 = dx * dx + dy * dy
      if (d2 < 1) {
        dx = Math.random() - 0.5
        dy = Math.random() - 0.5
        d2 = 1
      }
      const d = Math.sqrt(d2)
      const force = 2400 / d2
      const fx = (dx / d) * force
      const fy = (dy / d) * force
      a.vx -= fx
      a.vy -= fy
      b.vx += fx
      b.vy += fy
    }
  }
  for (const e of simEdges.value) {
    const dx = e.t.x - e.s.x
    const dy = e.t.y - e.s.y
    const d = Math.max(1, Math.hypot(dx, dy))
    const force = (d - 110) * 0.02
    const fx = (dx / d) * force
    const fy = (dy / d) * force
    e.s.vx += fx
    e.s.vy += fy
    e.t.vx -= fx
    e.t.vy -= fy
  }
  for (const node of list) {
    node.vx += (w / 2 - node.x) * 0.0015
    node.vy += (h / 2 - node.y) * 0.0015
    node.vx *= 0.85
    node.vy *= 0.85
    if (node.fx !== null) {
      node.x = node.fx
      node.vx = 0
    } else {
      node.x += node.vx
    }
    if (node.fy !== null) {
      node.y = node.fy
      node.vy = 0
    } else {
      node.y += node.vy
    }
  }
  alpha *= 0.99
  if (alpha > 0.02 || dragging) raf = requestAnimationFrame(tick)
}

function start() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(tick)
}

function startDrag(event: PointerEvent, node: SimNode) {
  event.preventDefault()
  selected.value = node
  dragging = true
  alpha = Math.max(alpha, 0.4)
  node.fx = node.x
  node.fy = node.y
  start()
  const move = (ev: PointerEvent) => {
    const rect = svgEl.value?.getBoundingClientRect()
    if (!rect) return
    node.fx = ev.clientX - rect.left
    node.fy = ev.clientY - rect.top
  }
  const up = () => {
    node.fx = null
    node.fy = null
    dragging = false
    alpha = Math.max(alpha, 0.3)
    start()
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}

watch(() => props.nodes, build)
watch(() => props.edges, build)
onMounted(() => requestAnimationFrame(build))
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div class="p-qg" :class="{ framed }">
    <svg ref="svgEl" class="p-qg-svg" :viewBox="`0 0 ${width} ${height}`" :style="{ height: `${height}px` }">
      <line
        v-for="(e, i) in simEdges"
        :key="`e${i}`"
        class="p-qg-edge"
        :x1="e.s.x"
        :y1="e.s.y"
        :x2="e.t.x"
        :y2="e.t.y"
      />
      <g
        v-for="n in simNodes"
        :key="n.id"
        class="p-qg-node"
        :class="{ active: selected?.id === n.id, hovered: hovered?.id === n.id }"
        @pointerdown="startDrag($event, n)"
        @click="emit('select', n)"
        @mouseenter="hovered = n"
        @mouseleave="hovered = null"
      >
        <circle
          :cx="n.x"
          :cy="n.y"
          :r="selected?.id === n.id ? 11 : hovered?.id === n.id ? 10 : 8"
          :fill="colorFor(n.group)"
        />
        <text
          v-if="simNodes.length <= 15 || hovered?.id === n.id || selected?.id === n.id"
          :x="n.x"
          :y="n.y + 22"
          text-anchor="middle"
        >
          {{ n.label }}
        </text>
      </g>
    </svg>
    <div v-if="hovered" class="p-qg-preview">
      <strong>{{ hovered.label }}</strong>
      <span>{{ hovered.group }} · #{{ hovered.id }}</span>
    </div>
  </div>
</template>

<style scoped>
.p-qg {
  position: relative;
  overflow: hidden;
  background: var(--surface, #fff);
}
.p-qg.framed {
  border: 1px solid var(--line, #e4e4e4);
  border-radius: 12px;
}
.p-qg-svg { display: block; width: 100%; }
.p-qg-edge { stroke: var(--line, #e4e4e4); stroke-width: 1.5; }
.p-qg-node { cursor: grab; }
.p-qg-node:active { cursor: grabbing; }
.p-qg-node circle { stroke: var(--surface, #fff); stroke-width: 2; transition: r 0.1s ease; }
.p-qg-node.hovered circle { stroke: var(--ink, #000); }
.p-qg-node text { font-size: 11px; fill: var(--muted, #6b6b6b); font-family: var(--font, sans-serif); pointer-events: none; }
.p-qg-preview {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border: 1px solid var(--line, #e4e4e4);
  border-radius: 10px;
  background: var(--surface, #fff);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  font-size: 13px;
}
.p-qg-preview span { font-size: 11px; color: var(--muted, #6b6b6b); }
</style>
