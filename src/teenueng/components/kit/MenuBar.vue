<script setup lang="ts">
import DropdownMenu from './DropdownMenu.vue'
import type { MenuItem } from '@/core/menu'

defineProps<{ menus: { id: string; label: string; items: MenuItem[] }[] }>()
const emit = defineEmits<{ select: [menu: string, item: string] }>()
</script>

<template>
  <nav class="p-menubar">
    <DropdownMenu
      v-for="m in menus"
      :key="m.id"
      :items="m.items"
      @select="(id) => emit('select', m.id, id)"
    >
      <template #trigger>
        <button type="button" class="p-menubar-item">{{ m.label }}</button>
      </template>
    </DropdownMenu>
  </nav>
</template>

<style scoped>
.p-menubar {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 36px;
  padding: 0 10px;
  border-bottom: 1px solid var(--line, #e4e4e4);
  background: var(--surface, #fff);
  flex: none;
}
.p-menubar-item {
  width: auto;
  background: transparent;
  border: 0;
  border-radius: 6px;
  padding: 5px 10px;
  font: inherit;
  font-size: 13px;
  color: var(--ink, #000);
  cursor: pointer;
}
.p-menubar-item:hover { background: var(--wash, #f6f6f6); }
</style>
