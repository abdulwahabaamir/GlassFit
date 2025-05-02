<template>
  <div class="bg-[#FFFFFF]  px-[20px] mt-[15px] mx-[20px] w-[calc(100%-40px)]">
    <div class="flex items-center justify-between h-[70px]">
      <h1 class="text-[32px] font-[700]">Glass Fit</h1>

      <div class="md:hidden">
        <button @click="isOpen = !isOpen" class="text-black focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <ul class="hidden md:flex flex-row gap-[40px] items-center">
        <li v-for="item in navbar_options" :key="item.name" class="cursor-pointer">
          <NuxtLink :to="item.path">
            <span class="text-[#000000] text-[16px] font-[400] hover:text-[#9C71FC]">
              {{ item.name }}
            </span>
          </NuxtLink>
        </li>
      </ul>

      <!-- Icons (hidden on small screens) -->
      <div class="hidden md:flex flex-row gap-[30px] items-center">
        <button><img src="/icons/Group.png" class="size-[24px]" alt="Icon 1" /></button>
        <button><img src="/icons/Group-1.png" class="size-[24px]" alt="Icon 2" /></button>
        <button><img src="/icons/Group-2.png" class="size-[24px]" alt="Icon 3" /></button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isOpen" class="md:hidden mt-4 flex flex-col gap-4">
      <NuxtLink v-for="item in navbar_options" :key="item.name" :to="item.path" class="text-black">
        {{ item.name }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const isOpen = ref(false)

const navbar_options = ref([
  { name: "ASAP Rocky", path: "/" },
  { name: "Sunglasses", path: "/glasses" },
  { name: "Eyeglasses", path: "/glasses" },
  { name: "AI Glasses", path: "/glasses" },
  { name: "Promo", path: "/glasses" }
])
</script>
