<template>
  <div class="bg-white px-5 mt-4 mx-5 w-[calc(100%-40px)]">
    <div class="flex items-center justify-between h-[70px]">
      
      <h1 class="text-2xl font-bold">Glass Fit</h1>

      <ul class="hidden gap-10 md:gap-4 lg:gap-[50px]  md:flex flex-row  items-center">
        <li v-for="item in navbar_options" :key="item.name" class="cursor-pointer">
          <NuxtLink :to="item.path" class="text-black text-base font-normal hover:text-[#9C71FC]">
            {{ item.name }}
          </NuxtLink>
        </li>
      </ul>

      <div class="flex flex-row gap-[0.5px] md:gap-1 lg:gap-4 items-center">

        <base-button theme="link" type="primary" @click="">
        <img src="/icons/Group.png" class="size-6" alt="Icon 1" />
          </base-button>
        <base-button theme="link" type="primary" @click="">
        <img src="/icons/Group-1.png" class="h-6 w-[18px]" alt="Icon 2" />
          </base-button>
        <base-button theme="link" type="primary" @click="">
        <img src="/icons/Group-2.png" class="size-6" alt="Icon 3" />
          </base-button>
        <!-- <button><img src="/icons/Group-1.png" class="h-6 w-[18px]" alt="Icon 2" /></button>
        <button><img src="/icons/Group-2.png" class="size-6" alt="Icon 3" /></button> -->
        
        <button @click="isOpen = !isOpen" class="md:hidden text-black focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
               stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </div>

    <div v-if="isOpen" class="md:hidden mt-4 flex flex-col gap-4 px-2 pb-4">
      <NuxtLink v-for="item in navbar_options" :key="item.name" :to="item.path"
                class="text-black text-base font-medium hover:text-[#9C71FC]">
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
  { name: "Eyeglasses", path: "/" },
  { name: "AI Glasses", path: "/" },
  { name: "Promo", path: "/" }
])
</script>
