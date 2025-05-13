<template>
  <div>
    <div class="relative w-auto h-[350px] bg-cover bg-top " style="background-image: url('/icons/glasses.png');"></div>

    <div class=" px-[40px] sm:px-[100px] py-[70px] w-[100%] ">
      <div class="flex flex-col text-center mb-[30px]">
        <h1 class="text-base font-normal">TREASURED FINDS</h1>
        <h1 class="text-xl sm:text-4xl font-semibold">Trendsetters' Choices</h1>
      </div>

      <div class="flex justify-between items-center mb-[20px] justify-between ">
        <base-button theme="ghost" type="primary" class="flex flex-row items-center justify-between  w-[95px] sm:w-[136px]">
          <img src="/icons/filter.png" class="size-4" alt="Filter icon" />
          <span class="text-sm sm:text-base font-medium">All Filters</span>
        </base-button>

        <div class="flex flex-col sm:flex-row items-center gap-2 sm:gap-8 md:gap-20 ">
          <h1 class="text-gray-400 text-sm sm:text-base font-normal ">251 Results</h1>
          <button class="flex items-center gap-2">
            <span class="text-xs sm:text-base font-normal">Sort by: Top Sellers</span>
            <img src="/icons/down_arrow.png" class="w-[8px] h-[4px]" alt="Down arrow" />
          </button>
        </div>
      </div>

      <div class=" mb-[50px] flex flex-wrap gap-4 2xl:gap-6 justify-center  w-full">
        <base-card
          v-for="(card, index) in cards"
          :key="index"
          :variants="card.variants"
          :title="card.title"
          :brand="card.brand"
          :price="card.price"
          :to="card.to"
        />
      </div>

      <div class="flex flex-row justify-center">
        <base-button theme="ghost" type="primary" class="flex flex-row items-center gap-2 w-[136px]">
          View More
        </base-button>
      </div>
    </div>
  </div>
</template>

<script setup>
const cards = [
  {
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: 'gray', image: '/icons/g3.png' }, 
      { color: 'red', image: '/icons/g5.png' },
      { color: 'brown', image: '/icons/g2.png' }
    ]
  },
  {
    title: "Oakley 009417 Holbrook XL",
    brand: "RADIANT",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: 'purple', image: '/icons/g4.png' },
      { color: 'gray', image: '/icons/g3.png' } 
    ]
  },
  {
    title: "Oakley 009417 Holbrook XL",
    brand: "JAON CRUZ",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: 'gray', image: '/icons/g3.png' }
    ]
  },
  {
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: 'yellow', image: '/icons/g22.png' }
    ]
  },
  {
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: 'black', image: '/icons/g5.png' }
    ]
  },
  {
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail",
    variants: [
      { color: 'green', image: '/icons/g2.png' }
    ]
  }
];
</script>
