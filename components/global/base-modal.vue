<template>
  <Teleport to="body">
    <div
      v-if="visible"
      ref="modal"
      class="relative fixed z-[1000] bg-white border rounded shadow-lg sm:p-6 py-4 px-2 w-full max-w-[70%] md:max-w-[400px] max-h-screen overflow-auto"
      :style="computedStyle"
    >
      <div v-if="title" class="mb-4 pr-8">
        <h2 class="text-base sm:text-4xl font-semibold">{{ title }}</h2>
      </div>

      <button
        @click="$emit('close')"
        class="absolute top-5 right-6 text-gray-500 hover:text-black"
      >
        ✕
      </button>

      <div class="flex flex-col gap-4">
        <slot />
      </div>
    </div>
  </Teleport>
</template>



<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['close']);


const props = defineProps({
  visible: Boolean,
  title: { type: String, default: '' },
  triggerPosition: {
    type: Object,
    default: () => ({ top: 0, left: 0, height: 0, width: 0 }),
  },
  offsetX: { type: Number, default: 0 },
  offsetY: { type: Number, default: 4 },
})

const modal = ref(null)
const computedStyle = ref({})

watch(
  () => props.visible,
  async (isVisible) => {
    if (isVisible) {
      document.body.classList.add('overflow-hidden') // ✅ prevent scrolling
      await nextTick()
      positionModal()
    } else {
      document.body.classList.remove('overflow-hidden') // ✅ restore scroll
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

  const rightMargin = 50 // pixels from the right edge

  if (leftPos + modalRect.width > windowWidth - rightMargin) {
    leftPos = windowWidth - modalRect.width - rightMargin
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


onMounted(() => {
  window.addEventListener('resize', positionModal)
  window.addEventListener('scroll', positionModal)
})

onUnmounted(() => {
  window.removeEventListener('resize', positionModal)
  window.removeEventListener('scroll', positionModal)
})
</script>
