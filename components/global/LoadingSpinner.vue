<template>
  <!-- Loading Spinner Component -->
  <svg
    class="animate-spin"
    :class="spinnerSize"
    viewBox="0 0 50 50"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
  >
    <circle
      cx="25"
      cy="25"
      r="20"
      stroke="currentColor"
      stroke-width="5"
      stroke-opacity="0.2"
    />
    <path
      d="M 25,5 A 20,20 0 0 1 45,25"
      stroke="currentColor"
      stroke-width="5"
      stroke-linecap="round"
    />
  </svg>
</template>

<script setup>
const props = defineProps({
  size: {
    type: String,
    default: 'w-5 h-5' // Tailwind size classes
  }
})

const spinnerSize = computed(() => props.size)
</script>
