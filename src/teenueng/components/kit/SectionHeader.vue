<script setup lang="ts">
defineProps<{ title: string; eyebrow?: string }>()
</script>

<template>
  <header class="p-sechead">
    <div class="p-sechead-left">
      <span v-if="eyebrow" class="p-sechead-eyebrow">{{ eyebrow }}</span>
      <h2>{{ title }}</h2>
      <slot />
    </div>
    <div v-if="$slots.actions" class="p-sechead-actions"><slot name="actions" /></div>
  </header>
</template>

<style scoped>
.p-sechead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--line, #e4e4e4);
}
.p-sechead-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.p-sechead-eyebrow { font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--muted, #6b6b6b); }
.p-sechead h2 { margin: 0; font-size: 22px; font-family: var(--font-display, serif); }
.p-sechead-actions { display: flex; align-items: center; gap: 8px; flex: none; }
</style>
