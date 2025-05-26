<template>
  <svg 
    width="11px" 
    height="7.5px" 
    viewBox="0 0 13 10" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M1 4.43182L5.23529 8.25L12 0.75" 
      :stroke="color" 
      stroke-width="2"
    />
  </svg>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: 'black'
  }
})
</script>