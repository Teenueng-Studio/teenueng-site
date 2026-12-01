<script setup lang="ts">
withDefaults(defineProps<{ title?: string; pad?: boolean }>(), { pad: true })
</script>

<template>
  <section class="p-panel" :class="{ pad }">
    <header v-if="title || $slots.actions" class="p-panel-head">
      <strong v-if="title" class="p-panel-title">{{ title }}</strong>
      <div v-if="$slots.actions" class="p-panel-actions"><slot name="actions" /></div>
    </header>
    <div class="p-panel-body"><slot /></div>
    <footer v-if="$slots.footer" class="p-panel-foot"><slot name="footer" /></footer>
  </section>
</template>

<style scoped>
.p-panel {
  border: 1px solid var(--line, #e4e4e4);
  border-radius: 12px;
  background: var(--surface, #fff);
}
.p-panel.pad .p-panel-body { padding: 18px; }
.p-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line, #e4e4e4);
}
.p-panel-title { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted, #6b6b6b); }
.p-panel-actions { display: flex; align-items: center; gap: 8px; }
.p-panel-foot { padding: 12px 18px; border-top: 1px solid var(--line, #e4e4e4); }
</style>
