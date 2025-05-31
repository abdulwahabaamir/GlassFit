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

      <div
        class="mb-[50px] flex flex-wrap gap-4 2xl:gap-6 justify-center w-full"
      >
        <base-card
          v-for="(card, index) in visibleCards"
          :key="index"
          :variants="card.variants"
          :title="card.title"
          :brand="card.brand"
          :price="card.price"
          :to="{ path: card.to, query: { id: card.id } }"
        />
      </div>

      <div
        class="flex flex-row justify-center"
        v-if="visibleCount < cards.length"
      >
        <base-button
          theme="ghost"
          type="primary"
          class="flex flex-row items-center gap-2 w-[136px]"
          @click="loadMore"
          label="View More"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
const visibleCount = ref(6);

const visibleCards = computed(() => cards.value.slice(0, visibleCount.value));

function loadMore() {
  visibleCount.value += 6;
}
const cards = ref([
  {
    id: 1,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: "gray", image: "/icons/g3.png" },
      { color: "red", image: "/icons/g5.png" },
      { color: "brown", image: "/icons/g2.png" },
    ],
  },
  {
    id: 2,
    title: "Oakley 009417 Holbrook XL",
    brand: "RADIANT",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: "purple", image: "/icons/g4.png" },
      { color: "gray", image: "/icons/g3.png" },
    ],
  },
  {
    id: 3,
    title: "Oakley 009417 Holbrook XL",
    brand: "JAON CRUZ",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "gray", image: "/icons/g3.png" }],
  },
  {
    id: 4,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "yellow", image: "/icons/g22.png" }],
  },
  {
    id: 5,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "black", image: "/icons/g5.png" }],
  },
  {
    id: 6,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "green", image: "/icons/g2.png" }],
  },
  {
    id: 7,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: "gray", image: "/icons/g3.png" },
      { color: "red", image: "/icons/g5.png" },
      { color: "brown", image: "/icons/g2.png" },
    ],
  },
  {
    id: 8,
    title: "Oakley 009417 Holbrook XL",
    brand: "RADIANT",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: "purple", image: "/icons/g4.png" },
      { color: "gray", image: "/icons/g3.png" },
    ],
  },
  {
    id: 9,
    title: "Oakley 009417 Holbrook XL",
    brand: "JAON CRUZ",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "gray", image: "/icons/g3.png" }],
  },
  {
    id: 10,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "yellow", image: "/icons/g22.png" }],
  },
  {
    id: 11,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "black", image: "/icons/g5.png" }],
  },
  {
    id: 12,
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [{ color: "green", image: "/icons/g2.png" }],
  },
]);
</script>
