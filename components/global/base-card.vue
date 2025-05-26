<template>
  <div class="flex flex-col gap-2 items-center mt-10 sm:mt-6 lg:mt-4  w-[300px] sm:w-[400px] md:w-[347px] 2xl:w-[400px] h-auto lg:h-[500px] ">
    <div class="relative flex flex-col  w-full h-[330px] sm:h-[400px]  bg-[#F5F5F5] ">
      <button
        class="absolute top-6 right-6 z-10 w-[20px] h-[20px]"
        @click="toggleFavorite"
      >
      <RedFavouriteIcon v-if="isFavorite" />
          <FavouriteIcon v-else/>
        <!-- <img 
          :src="isFavorite ? '/icons/heart_clicked.png' : '/icons/heart.png'" 
          :alt="isFavorite ? 'favorited' : 'not favorited'" 
        /> -->
      </button>

      <NuxtLink :to="to" class="h-full w-full" >
        <img
          :src="currentImage"
          alt="product"
          class=" cursor-pointer w-full h-full object-contain"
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

    <!-- Color circles (show ALL colors) -->
    <div class="flex gap-[10px]">
      <button
        v-for="(variant, index) in variants"
        :key="index"
        @click="currentIndex = index"
        class="size-[13px] rounded-full border border-gray-400"
        :style="{ backgroundColor: variant.color }"
      ></button>
    </div>

    <NuxtLink :to="to">
      <h3 class=" text-center text-xl font-semibold">
        {{ title }}
      </h3>
    </NuxtLink>

    <p class=" text-center text-gray-700 text-base font-normal">
      ${{ price.toFixed(2) }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  variants: {
    type: Array,
    default: () => [],
  },
  title: String,
  brand: String,
  price: Number,
  to: {
    type: [String, Object],
    required: true
  }
})

const currentIndex = ref(0)
const isFavorite = ref(false)

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}

const currentImage = computed(() => props.variants[currentIndex.value]?.image || '')
</script>
