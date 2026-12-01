<script setup lang="ts">
defineProps<{ label: string; value?: string | number; foot?: string }>()
</script>

<template>
  <div class="p-kpi">
    <div class="p-kpi-label">{{ label }}</div>
    <div class="p-kpi-value">
      <slot>{{ value }}</slot>
    </div>
    <div v-if="foot || $slots.foot" class="p-kpi-foot"><slot name="foot">{{ foot }}</slot></div>
  </div>
</template>

<style scoped>
.p-kpi {
  border: 1px solid var(--line, #e4e4e4);
  border-radius: 12px;
  padding: 18px;
  background: var(--surface, #fff);
}
.p-kpi-label { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted, #6b6b6b); }
.p-kpi-value { font-family: var(--font-display, serif); font-size: 34px; font-weight: 700; line-height: 1.1; }
.p-kpi-foot { font-size: 12px; color: var(--muted, #6b6b6b); }
</style>
