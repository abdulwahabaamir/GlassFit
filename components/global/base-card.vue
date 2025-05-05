<template>
  <div class="flex flex-col items-center w-[100%] ">
    <!-- Card Box -->
    <div
      class="relative overflow-hidden flex flex-col items-center justify-between w-full h-[400px] bg-gray-100"
    >
      <!-- Favorite Icon -->
      <button class="absolute top-6 right-6 text-gray-500 hover:text-black z-10">
        <img src="/icons/heart.png" alt="heart icon" />
      </button>

      <!-- Product Image -->
      <img
        :src="image"
        alt="product"
        class="object-contain w-full h-[307.5px]"
      />

      <!-- Brand -->
      <div
        v-if="brand"
        class="absolute bottom-6 left-4 text-sm font-semibold tracking-widest text-black whitespace-nowrap"
        style="transform: rotate(-90deg); transform-origin: left bottom;"
      >
        {{ brand }}
      </div>
    </div>

    <!-- Title -->
    <h3 class="mt-4 text-center text-xl font-semibold">
      {{ title }}
    </h3>

    <!-- Price -->
    <p class="mt-1 text-center text-gray-700 text-base font-normal">
      ${{ price.toFixed(2) }}
    </p>
  </div>
</template>


<script setup>
const props = defineProps({
  image: String,
  title: String,
  brand: String, // used as vertical text at bottom-left
  price: Number,
});
</script>
