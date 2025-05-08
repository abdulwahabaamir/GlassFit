<template>
  <div class="flex flex-col items-center w-full">
    <div
      class="relative overflow-hidden flex flex-col items-center justify-between w-full h-[400px] bg-gray-100"
    >
    <button 
        class="absolute top-6 right-6 z-10 w-[20px] h-[20px]"
        @click="toggleFavorite"
      >
        <img 
          :src="isFavorite ? '/icons/heart_clicked.png' : '/icons/heart.png'" 
          :alt="isFavorite ? 'favorited' : 'not favorited'" 
          class="" 
        />
      </button>

      <NuxtLink :to="to" class="cursor-pointer my-12 w-[75%] h-[307.5px]">
        <img
          :src="images[currentIndex]"
          alt="product"
          class=""
        />
      </NuxtLink>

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

    <NuxtLink :to="to">
        <h3 class="mt-4 text-center text-xl font-semibold">
          {{ title }}
        </h3>
    </NuxtLink>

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
  to: {
    type: String,
    required: true
  }
});

const currentIndex = ref(0)
const isFavorite = ref(false)

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
  // You could also emit an event here to notify the parent component
  // emit('favorite-toggle', isFavorite.value)
}
</script>