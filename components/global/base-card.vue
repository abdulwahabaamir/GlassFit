<template>
  <div class="flex flex-col gap-2 items-center mt-10 sm:mt-6 lg:mt-4  w-[300px] sm:w-[400px] md:w-[347px] 2xl:w-[400px] h-auto lg:h-[500px] ">
    <div class="relative flex flex-col  justify-center w-full h-[330px] sm:h-[400px]  bg-[#F5F5F5] ">
      <button
        class="absolute top-6 right-6 z-10 w-[20px] h-[20px]"
        @click="toggleFavorite"
      >
        <img 
          :src="isFavorite ? '/icons/heart_clicked.png' : '/icons/heart.png'" 
          :alt="isFavorite ? 'favorited' : 'not favorited'" 
        />
      </button>

      <NuxtLink :to="to" class="cursor-pointer w-full h-[75%] flex items-center justify-between  ">
        <img
          :src="currentImage"
          alt="product"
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

<!-- 
<template>
  <div class="h-[520px] w-[400px]">
    <div class="h-[400px] w-[400px] bg-[#F5F5F5] flex flex-col relative">
      <div class="absolute top-4 right-4">
        <img
          src="/public/images/products/heart.png"
          alt=""
          class="w-[20px] h-auto flex"
         
        />
      </div>
      <div>
        <img
          :src="productImage[activeImageIndex]"
          alt=""
          class="w-full h-auto cursor-pointer"
          @click="$emit('click')"
           
        />
      </div>
      <div class="absolute top-78 right-78 transform -rotate-90">
        <h2 class="uppercase w-[120px] truncate">{{ title }}</h2>
      </div>
      <div
        class="flex flex-col items-center justify-center text-center mt-4 mb-2"
      >
        <div
          class="flex flex-wrap justify-center gap-2 mb-3 max-w-[200px] mx-auto"
        >
          <button
            v-for="(image, index) in productImage"
            :key="index"
            
            @click="activeImageIndex = index"
            :class="[
              'h-[12px] w-[12px] rounded-full cursor-pointer',
              activeImageIndex === index ? 'bg-blue-400' : 'bg-gray-300'
            ]"
          ></button>
        </div >
        <h1 class="text-[16px] font-bold cursor-pointer" @click="$emit('click')">{{ productName }}</h1>
        <p class="text-[14px] text-gray-600">{{ productDescription }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
defineProps({
  productName: {
    type: String,
    default: "Product name",
  },
  productDescription: {
    type: String,
    default: "Product Description",
  },
  productImage: {
    type: Array,
    default: () => ["/images/products/product1.png"],
  },
  title: {
    type: String,
    default: "COSTA",
  },
});

const activeImageIndex = ref(0);

const emit = defineEmits(['click']);
</script> -->