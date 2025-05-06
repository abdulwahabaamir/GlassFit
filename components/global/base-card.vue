<template>
  <div class="flex flex-col items-center w-full">
  
    <div
      class="relative overflow-hidden flex flex-col items-center justify-between w-full h-[400px] bg-gray-100"
    >
      <button class="absolute top-6 right-6 z-10">
        <img src="/icons/heart.png" alt="heart icon" />
      </button>

      <img
        :src="images[currentIndex]"
        alt="product"
        class="object-contain w-full h-[307.5px]"
      />

      <div
        v-if="brand"
        class="absolute bottom-6 left-8 text-sm font-semibold text-black whitespace-nowrap"
        style="transform: rotate(-90deg); transform-origin: left bottom;"
      >
        {{ brand }}
      </div>
    </div>

    <div class="flex gap-2 mt-4">
      <button
        v-for="(img, index) in images"
        :key="index"
        @click="currentIndex = index"
        class="w-3 h-3 rounded-full"
        :class="{
          'bg-gray-400': currentIndex !== index,
          'bg-blue-500': currentIndex === index,
        }"
      ></button>
    </div>

    <h3 class="mt-4 text-center text-xl font-semibold">
      {{ title }}
    </h3>

    <p class="mt-1 text-center text-gray-700 text-base font-normal">
      ${{ price.toFixed(2) }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  title: String,
  brand: String,
  price: Number,
});


const currentIndex = ref(0)
</script>
