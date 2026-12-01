<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    block?: boolean
    disabled?: boolean
    loading?: boolean
    caps?: boolean
    href?: string
  }>(),
  { variant: 'secondary', size: 'md', type: 'button', caps: true },
)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    class="p-btn"
    :class="[`v-${variant}`, `s-${size}`, { block, nocaps: !caps }]"
    :href="href"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled || loading"
  >
    <span v-if="loading" class="p-btn-spin" aria-hidden="true" />
    <slot />
  </component>
</template>

<style scoped>
.p-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: auto;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink, #000);
  background: transparent;
  border: 1.5px solid var(--ink, #000);
  border-radius: 999px;
  padding: 9px 18px;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.p-btn:hover { background: var(--ink, #000); color: var(--paper, #fff); }
.p-btn:disabled { opacity: 0.5; cursor: default; }
.p-btn:disabled:hover { background: transparent; color: var(--ink, #000); }
.p-btn.nocaps { text-transform: none; letter-spacing: 0.02em; }
.v-primary { background: var(--ink, #000); color: var(--paper, #fff); }
.v-primary:hover { background: #222; color: #fff; }
.v-ghost { border-color: transparent; }
.v-ghost:hover { background: var(--wash, #f6f6f6); color: var(--ink, #000); }
.v-danger { border-color: var(--ink, #000); }
.s-sm { padding: 5px 12px; font-size: 11px; }
.s-lg { padding: 12px 26px; font-size: 13px; }
.block { width: 100%; }
.p-btn-spin {
  width: 12px;
  height: 12px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: p-btn-spin 0.7s linear infinite;
}
@keyframes p-btn-spin { to { transform: rotate(360deg); } }
</style>
