<template>
    <Teleport to="body">
      <div
        v-if="visible"
        class="absolute z-[1000] bg-white border rounded shadow-lg"
        :style="modalStyle"
        ref="modal"
      >
        <div class="flex justify-between items-center border-b px-4 py-2">
          <h2 class="text-4xl font-semibold">{{ title }}</h2>
          <button
            @click="$emit('close')"
            class="text-gray-500 hover:text-black transition"
          >
            ✕
          </button>
        </div>
        <div class="p-4">
          <slot />
        </div>
      </div>
    </Teleport>
  </template>
  
  <script setup>
  import { computed, ref } from 'vue'
  
  const props = defineProps({
    visible: Boolean,
    width: {
      type: String,
      default: '200px',
    },
    height: {
      type: String,
      default: '150px',
    },
    triggerPosition: {
      type: Object, // expects { top: number, left: number, height: number }
      default: () => ({ top: 0, left: 0, height: 0 }),
    },
    title: {
      type: String,
      default: '',
    },
  })
  
  const modal = ref(null)
  
  const modalStyle = computed(() => ({
    width: props.width,
    height: props.height,
    top: `${props.triggerPosition.top + props.triggerPosition.height}px`,
    left: `${props.triggerPosition.left}px`,
    position: 'absolute',
  }))
  </script>
  