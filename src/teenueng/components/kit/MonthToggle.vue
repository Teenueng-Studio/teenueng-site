<script setup lang="ts">
// Reusable month navigator — compact ‹ Month › toggle (used by every hub card
// that selects a month: Home, Monthly Planner, Performance).
import { monthName } from '@/core/i18n'

const props = defineProps<{ modelValue: number; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [number] }>()

function shift(delta: number): void {
  if (props.disabled) return
  const next = props.modelValue + delta
  if (next >= 1 && next <= 12) emit('update:modelValue', next)
}
</script>

<template>
  <div class="month-toggle" :class="{ disabled }" role="group" aria-label="Month">
    <button type="button" class="mt-btn" :disabled="disabled || modelValue <= 1" aria-label="Previous month" @click="shift(-1)">‹</button>
    <span class="mt-label">{{ monthName(modelValue) }}</span>
    <button type="button" class="mt-btn" :disabled="disabled || modelValue >= 12" aria-label="Next month" @click="shift(1)">›</button>
  </div>
</template>
