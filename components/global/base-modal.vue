<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="fixed inset-0 z-[999]"
      @click="$emit('close')"
    >
      <div
        ref="modal"
        class="absolute bg-white border shadow-lg p-4 w-full max-w-[400px] flex flex-col gap-2"
        :style="computedStyle"
        @click.stop
      >
        <button
          @click="$emit('close')"
          class="absolute top-3 right-3 text-gray-500 hover:text-black text-xl sm:text-base"
        >
          ✕
        </button>
        <div v-if="title" class="mb-4 pr-6">
          <h2 class="text-2xl sm:text-4xl font-semibold">{{ title }}</h2>
        </div>
        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, computed } from 'vue';

const emit = defineEmits(['close']);
const props = defineProps({
  visible: Boolean,
  title: String,
  position: Object, // { top, left, height, width }
});

const modal = ref(null);
const computedStyle = ref({});
const isSmallScreen = ref(false);

// Responsive right margin
const rightMargin = computed(() => isSmallScreen.value ? 16 : 120);

function checkScreenSize() {
  isSmallScreen.value = window.innerWidth < 640; // Tailwind's 'sm' breakpoint
}

function calculatePosition(pos) {
  if (!pos) return {};
  
  const modalWidth = 400; // Fixed 400px width
  const windowWidth = window.innerWidth;
  
  // Default position (below trigger)
  let left = pos.left;
  let top = pos.top + pos.height;

  // On small screens, center the modal if it would overflow
  if (isSmallScreen.value) {
    if (left + modalWidth > windowWidth) {
      left = (windowWidth - modalWidth) / 2; // Center horizontally
    }
    left = Math.max(left, 16); // Ensure minimum left margin
  } 
  // On larger screens
  else {
    // Adjust if modal would go off the right edge
    if (left + modalWidth > windowWidth - rightMargin.value) {
      left = windowWidth - modalWidth - rightMargin.value;
    }
    // Ensure modal doesn't go off the left edge
    left = Math.max(left, rightMargin.value);
  }

  // Adjust if modal goes off bottom
  const windowHeight = window.innerHeight;
  const modalHeightEstimate = isSmallScreen.value ? windowHeight * 0.6 : 300;
  if (top + modalHeightEstimate > windowHeight) {
    top = Math.max(16, pos.top - modalHeightEstimate); // Show above trigger or at top
  }

  return {
    top: `${top}px`,
    left: `${left}px`,
    maxWidth: `${modalWidth}px`,
    width: isSmallScreen.value ? 'calc(100vw - 32px)' : `${modalWidth}px` // Full width minus margins on mobile
  };
}

watch(() => props.position, (pos) => {
  computedStyle.value = calculatePosition(pos);
}, { deep: true });

function handleResize() {
  checkScreenSize();
  computedStyle.value = calculatePosition(props.position);
}

onMounted(() => {
  checkScreenSize();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
</script>