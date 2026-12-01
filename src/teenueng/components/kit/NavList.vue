<script setup lang="ts">
const model = defineModel<string>()
defineProps<{
  items: { id: string; label: string; meta?: string }[]
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <nav class="p-navlist">
    <div v-if="title || subtitle" class="p-navlist-head">
      <strong v-if="title" class="p-navlist-title">{{ title }}</strong>
      <span v-if="subtitle" class="p-navlist-sub">{{ subtitle }}</span>
    </div>
    <button
      v-for="it in items"
      :key="it.id"
      type="button"
      class="p-navlist-item"
      :class="{ active: model === it.id }"
      @click="model = it.id"
    >
      <span class="p-navlist-label">{{ it.label }}</span>
      <span v-if="it.meta" class="p-navlist-meta">{{ it.meta }}</span>
    </button>
  </nav>
</template>

<style scoped>
.p-navlist { display: flex; flex-direction: column; gap: 2px; }
.p-navlist-head { display: flex; flex-direction: column; gap: 2px; padding: 0 12px 10px; }
.p-navlist-title { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted, #6b6b6b); }
.p-navlist-sub { font-size: 11px; color: var(--muted, #6b6b6b); }
.p-navlist-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  border-left: 3px solid transparent;
  padding: 9px 12px;
  font: inherit;
  font-size: 13px;
  color: var(--muted, #6b6b6b);
  cursor: pointer;
}
.p-navlist-item:hover { background: var(--wash, #f6f6f6); color: var(--ink, #000); }
.p-navlist-item.active { color: var(--ink, #000); border-left-color: var(--ink, #000); font-weight: 600; }
.p-navlist-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.p-navlist-meta { font-family: var(--mono, monospace); font-size: 10px; letter-spacing: 0.06em; color: var(--muted, #6b6b6b); text-transform: uppercase; }
</style>
