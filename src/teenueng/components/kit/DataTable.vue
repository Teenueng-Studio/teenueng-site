<script setup lang="ts">
// DataTable — generic hairline table (huuk .tbl chrome).
// Columns in, rows in; per-column cell slots; optional sorting + row click.
import { computed, ref } from 'vue'

export interface DataTableColumn {
  key: string
  label: string
  width?: string
  align?: 'left' | 'right'
  sortable?: boolean
}

const props = withDefaults(
  defineProps<{
    columns: DataTableColumn[]
    rows: any[]
    rowKey?: string
    loading?: boolean
    empty?: string
    clickable?: boolean
  }>(),
  { rowKey: 'id', loading: false, empty: 'No rows yet.', clickable: false },
)
const emit = defineEmits<{ 'row-click': [row: any] }>()

const sortKey = ref('')
const sortDir = ref<'asc' | 'desc'>('asc')

function toggleSort(col: DataTableColumn): void {
  if (!col.sortable) return
  if (sortKey.value === col.key) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else {
    sortKey.value = col.key
    sortDir.value = 'asc'
  }
}

const sorted = computed(() => {
  if (!sortKey.value) return props.rows
  const dir = sortDir.value === 'asc' ? 1 : -1
  return [...props.rows].sort((a, b) => {
    const av = a[sortKey.value]
    const bv = b[sortKey.value]
    if (av == null) return 1
    if (bv == null) return -1
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir
    return String(av).localeCompare(String(bv)) * dir
  })
})
</script>

<template>
  <div>
    <p v-if="loading" class="muted">Loading rows…</p>
    <p v-else-if="!rows.length" class="muted">{{ empty }}</p>
    <div v-else class="tblwrap">
      <table class="tbl">
        <thead>
          <tr>
            <th
              v-for="c in columns"
              :key="c.key"
              :class="{ sortable: c.sortable }"
              :style="{ width: c.width, textAlign: c.align ?? 'left' }"
              @click="toggleSort(c)"
            >
              {{ c.label }}
              <span v-if="sortKey === c.key">{{ sortDir === 'asc' ? '↑' : '↓' }}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in sorted"
            :key="String(row[rowKey])"
            :class="{ clickable, selected: false }"
            @click="emit('row-click', row)"
          >
            <td v-for="c in columns" :key="c.key" :style="{ textAlign: c.align ?? 'left' }">
              <slot :name="`cell-${c.key}`" :row="row" :value="row[c.key]">
                {{ row[c.key] ?? '—' }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
