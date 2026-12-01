<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ cellRef: string; value: string; disabled?: boolean }>()
const emit = defineEmits<{ commit: [value: string]; goto: [ref: string]; draft: [value: string]; cancel: [] }>()

const draft = ref(props.value)
const refDraft = ref(props.cellRef)
watch(
  () => props.value,
  (v) => (draft.value = v),
)
watch(
  () => props.cellRef,
  (v) => (refDraft.value = v),
)

function submitRef() {
  const v = refDraft.value.trim()
  if (v) emit('goto', v)
  refDraft.value = props.cellRef
}

function submitFormula() {
  emit('commit', draft.value)
}

function onCancel() {
  draft.value = props.value
  emit('cancel')
}
</script>

<template>
  <div class="p-formulabar">
    <input
      v-model="refDraft"
      class="p-fb-ref"
      spellcheck="false"
      aria-label="Cell reference"
      @keydown.enter.prevent="submitRef"
      @keydown.esc="refDraft = props.cellRef"
      @blur="refDraft = props.cellRef"
    />
    <span class="p-fb-fx" aria-hidden="true">fx</span>
    <input
      v-model="draft"
      class="p-fb-input"
      :disabled="disabled"
      spellcheck="false"
      @keydown.enter.prevent="submitFormula"
      @keydown.esc.prevent="onCancel"
      @input="emit('draft', ($event.target as HTMLInputElement).value)"
    />
  </div>
</template>

<style scoped>
.p-formulabar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 10px;
  border-bottom: 1px solid var(--line, #e4e4e4);
  background: var(--surface, #fff);
  flex: none;
}
.p-fb-ref {
  width: 76px;
  text-align: center;
  font-size: 12px;
  font-family: var(--mono, monospace);
  color: var(--ink, #000);
  border: 1px solid var(--line, #e4e4e4);
  border-radius: 6px;
  padding: 4px 8px;
  flex: none;
  background: transparent;
  outline: none;
}
.p-fb-ref:focus { border-color: var(--ink, #000); }
.p-fb-fx {
  font-size: 12px;
  font-style: italic;
  color: var(--muted, #6b6b6b);
  flex: none;
}
.p-fb-input {
  flex: 1;
  border: 0;
  border-radius: 0;
  padding: 4px 2px;
  font-size: 13px;
  font-family: var(--mono, monospace);
  color: var(--ink, #000);
  background: transparent;
  outline: none;
}
.p-fb-input:focus { border-bottom: 1px solid var(--ink, #000); }
</style>
