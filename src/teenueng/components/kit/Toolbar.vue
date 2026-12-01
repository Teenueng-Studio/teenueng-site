<script setup lang="ts">
// Toolbar — horizontal tool strip with group separators.
</script>

<template>
  <div class="p-toolbar">
    <slot />
  </div>
</template>

<style scoped>
.p-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 44px;
  padding: 0 10px;
  border-bottom: 1px solid var(--line, #e4e4e4);
  background: var(--surface, #fff);
  overflow-x: auto;
  flex: none;
}
.p-toolbar :deep(.sep) {
  width: 1px;
  height: 20px;
  background: var(--line, #e4e4e4);
  margin: 0 6px;
  flex: none;
}
.p-toolbar :deep(.tool-label) {
  font-size: 12px;
  font-weight: 600;
  margin-right: 6px;
  white-space: nowrap;
}
</style>
