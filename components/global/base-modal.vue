<template>
  <Teleport to="body">
    <div
      v-if="visible"
      ref="modal"
      class="fixed z-[1000] bg-white border rounded shadow-lg p-8 w-full max-w-[70%] md:max-w-[400px] max-h-screen overflow-auto "
      :style="computedStyle"
    >
      <div class="flex justify-between items-center pb-2 mb-2">
        <h2 class="text-4xl font-semibold">{{ title }}</h2>
        <button
          @click="$emit('close')"
          class="text-gray-500 hover:text-black transition"
        >
          ✕
        </button>
      </div>
      <div class="flex flex-col gap-6">
        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  visible: Boolean,
  title: { type: String, default: '' },
  triggerPosition: {
    type: Object,
    default: () => ({ top: 0, left: 0, height: 0, width: 0 }),
  },
  offsetX: { type: Number, default: 0 },
  offsetY: { type: Number, default: 0 },
})

const modal = ref(null)
const computedStyle = ref({})

watch(
  () => props.visible,
  async (isVisible) => {
    if (isVisible) {
      await nextTick()
      positionModal()
    }
  }
)

function positionModal() {
  const modalEl = modal.value
  const { top, left, height } = props.triggerPosition
  if (!modalEl) return

  const modalRect = modalEl.getBoundingClientRect()
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight

  let topPos = top + height + props.offsetY
  let leftPos = left + props.offsetX

  if (leftPos + modalRect.width > windowWidth) {
    leftPos = windowWidth - modalRect.width - 10
  }
  if (topPos + modalRect.height > windowHeight) {
    topPos = top - modalRect.height - 10
  }

  computedStyle.value = {
    position: 'fixed',
    top: `${topPos}px`,
    left: `${leftPos}px`,
  }
}
</script>
