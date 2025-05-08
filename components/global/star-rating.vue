<template>
    <div class="star-rating">
      <span
        v-for="star in 5"
        :key="star"
        class="star"
        :class="{ 'readonly': readonly }"
      >
        <span class="star-background">★</span>
        <span 
          class="star-fill " 
          :style="{ width: getStarFillPercentage(star) }"
        >★</span>
      </span>
      <p v-if="showRating" class="font-normal text-sm ml-2"> {{ currentRating.toFixed(1) }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  const props = defineProps({
    modelValue: { type: Number, default: 0 },
    showRating: { type: Boolean, default: true },
    readonly: { type: Boolean, default: true }
  });
  
  const currentRating = ref(props.modelValue);
  
  const getStarFillPercentage = (star) => {
    if (currentRating.value >= star) return '100%'; 
    if (currentRating.value <= star - 1) return '0%'; 
    const fillPercentage = (currentRating.value - (star - 1)) * 100;
    return `${fillPercentage}%`; 
  };
  </script>
  
  <style scoped>
  .star-rating {
    display: inline-flex;
    font-size: 14px;
    gap: 2px;
  }
  
  .star {
    position: relative;
    color: #ccc;
    cursor: default;
  }
  
  .star-background {
    opacity: 1;
    color: #ccc;
  }
  
  .star-fill {
    position: absolute;
    top: 0;
    left: 0;
    white-space: nowrap;
    overflow: hidden;
    color: #FFD700; 
    width: 0%; 
  }
  
  .readonly {
    pointer-events: none;
  }
  </style>