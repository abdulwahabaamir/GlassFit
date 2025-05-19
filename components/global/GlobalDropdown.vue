<template>
  <div ref="root" class="relative">
    <label v-if="label" class="block mb-1 text-base font-medium">
      {{ label }}
    </label>

    <div
      class="border px-5 py-2.5 w-full flex justify-between items-center cursor-pointer"
      @click="toggle"
    >
      <span class="text-xs sm:text-base font-normal">
        {{ current }}
      </span>
      <img src="/icons/dropdown3.png" alt="▼" class="w-[14px] h-[10px]" />
    </div>

    <div
      v-if="open"
      class="absolute left-0 w-full bg-white shadow-md border border-gray-200 rounded z-10 mt-1"
    >
      <button
        v-for="opt in options"
        :key="opt"
        @click.stop="select(opt)"
        class="block w-full text-left px-4 py-2 hover:bg-gray-100"
      >
        {{ opt }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  options: { type: Array, required: true },
  modelValue: { type: [String, Number], default: null },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const root = ref(null)
const open = ref(false)

const current = ref(props.modelValue ?? props.options[0])
if (props.modelValue === null || props.modelValue === undefined) {
  emit('update:modelValue', current.value)
}

function toggle() {
  open.value = !open.value
}

function select(val) {
  current.value = val
  emit('update:modelValue', val)
  open.value = false
}

function onClickOutside(e) {
  if (root.value && !root.value.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
})

watch(
  () => props.modelValue,
  (v) => {
    current.value = v ?? props.options[0]
  }
)
</script>


