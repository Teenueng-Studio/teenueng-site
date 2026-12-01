<script setup lang="ts">
defineProps<{ brand?: string; title: string; subtitle?: string }>()
</script>

<template>
  <div class="p-authshell">
    <div class="p-authcard">
      <span v-if="brand" class="p-authbrand">{{ brand }}</span>
      <h1>{{ title }}</h1>
      <p v-if="subtitle" class="p-authsub">{{ subtitle }}</p>
      <slot />
      <div v-if="$slots.footer" class="p-authfooter"><slot name="footer" /></div>
    </div>
  </div>
</template>

<style scoped>
.p-authshell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px;
  background: var(--surface, #fff);
}
.p-authcard {
  width: 100%;
  max-width: 440px;
  background: var(--surface, #fff);
  border: 1px solid var(--line, #e4e4e4);
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  padding: 32px;
}
.p-authbrand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  font-family: var(--font-display, serif);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.p-authcard h1 { font-size: 26px; line-height: 1.1; letter-spacing: -0.02em; margin: 0 0 8px; }
.p-authsub { font-size: 14px; color: var(--muted, #6b6b6b); margin: 0 0 24px; }
.p-authfooter {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--line, #e4e4e4);
  font-size: 12px;
  color: var(--muted, #6b6b6b);
  text-align: center;
}
</style>
