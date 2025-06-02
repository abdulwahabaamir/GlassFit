<template>
  <div>
    <div
      class="hidden md:block relative w-auto h-[350px] bg-cover bg-top"
      style="background-image: url('/icons/glasses.png')"
    ></div>
    <div
      class="md:hidden relative w-auto h-[230px] bg-cover bg-top"
      style="background-image: url('/icons/glasses_s.png')"
    ></div>

    <div class="px-[40px] sm:px-[100px] py-[40px] sm:py-[70px] w-[100%]">
      <div class="flex flex-col text-center mb-[30px]">
        <h1 class="text-base font-normal">TREASURED FINDS</h1>
        <h1 class="text-xl sm:text-4xl font-semibold">Trendsetters' Choices</h1>
      </div>

      <div
        class="flex justify-between items-center mb-[10px] sm:mb-[20px] justify-between"
      >
        <base-button
          label="All Filters"
          theme="ghost"
          type="primary"
          class="flex flex-row items-center justify-between w-[95px] sm:w-[136px]"
        >
          <template #icon>
            <FilterIcon />
          </template>
        </base-button>

        <div
          class="flex flex-col sm:flex-row items-center gap-2 sm:gap-8 md:gap-20"
        >
          <h1 class="text-gray-400 text-sm sm:text-base font-normal">
            251 Results
          </h1>
          <button class="flex items-center gap-2">
            <span class="text-xs sm:text-base font-normal"
              >Sort by: Top Sellers</span
            >
            <DropdownIcon />
          </button>
        </div>
      </div>
      <div v-if="isLoading" class="flex justify-center items-center mt-10">
        <LoadingSpinner size="w-10 h-10"/>
      </div>
      <div
        v-else="products.length > 0"
        class="mb-[50px] flex flex-wrap gap-4 2xl:gap-6 justify-center w-full"
      >
        <base-card
          v-for="product in products"
          :key="product._id"
          :variants="product.frame"
          :title="product.name"
          :brand="product.brand"
          :price="product.price"
          :to="`/glassesDetail/${product._id}`"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useProductsStore } from "~/store/products";
import { storeToRefs } from "pinia";

const productStore = useProductsStore();
const { products, isLoading, error } = storeToRefs(productStore);

onMounted(async () => {
  await productStore.getAllProducts();
  console.log(products.value);
});
</script>
