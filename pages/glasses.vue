<template>
  <div>
    <div class="relative w-auto h-[350px] bg-cover bg-top" style="background-image: url('/icons/glasses.png');">
    </div>
    <div class="bg-white px-[50px] sm:px-[100px] py-[70px] w-[100%] ">

      <div class=" flex flex-col text-center mb-[30px]">
        <h1 class="text-base font-normal">TREASURED FINDS</h1>
        <h1 class="text-4xl font-semibold">Trendsetters' Choices</h1>
      </div>

      <div class="flex flex-row justify-between item-center">
        <base-button theme="ghost" type="primary" @click="" class="flex flex-row items-center gap-2 w-[136px]">
          <img src="/icons/filter.png" class="w-[16px] h-[16px]" alt="Filter icon" />
          <span>All Filters</span>
        </base-button>
        <div class="flex flex-col sm:flex-row items-center mb-[20px]">
          <h1 class="text-gray-400 text-base font-normal mr-[10px] md:mr-[40px]">251 Results</h1>
          <base-button theme="link" type="primary" @click="">
            <span>Sort by: Top Sellers</span>
            <img src="/icons/down_arrow.png" class="w-[8px] h-[4px]" alt="Filter icon" />
          </base-button>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-[50px]">
    <base-card
      v-for="(card, index) in cards"
      :key="index"
      :images="card.images"
      :title="card.title"
      :brand="card.brand"
      :price="card.price"
      :to="card.to"
    />
  </div>

      <div class="flex  flex-row justify-center ">
        <base-button theme="ghost" type="primary" @click="" class="flex flex-row items-center gap-2 w-[136px]">
          View More
        </base-button>
      </div>

    </div>
  </div>
</template>

<script setup>
const cards = [
  {
    images: ['/icons/g1.png', '/icons/g5.png'],
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224,
    to: "/glassesDetail"
  },
  {
    images: ['/icons/g4.png', '/icons/g3.png'],
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224.00,
    to: "/"
  },
  {
    images: ['/icons/g3.png'],
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224.00,
    to: "/"
  },
  {
    images: ['/icons/g22.png'],
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224.00,
    to: "/"
  },
  {
    images: ['/icons/g5.png'],
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224.00,
    to: "/"
  },
  {
    images: ['/icons/g2.png'],
    title: "Oakley 009417 Holbrook XL",
    brand: "COSTA",
    price: 224.00,
    to: "/"
  }
];
</script>
