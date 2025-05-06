<template>
    <div>
      <div class="h-auto sm:h-[450px] bg-[#F2F2F2] text-black font-bold px-4 md:px-16 py-8 flex flex-col justify-evenly">
        
        <div class="flex flex-col lg:flex-row items-center md:items-start justify-evenly gap-6 md:gap-12">
          
          <div class="text-center md:text-left max-w-[90%] md:max-w-[538px]">
            <h1 class="text-2xl sm:text-[30px] md:text-[40px] font-bold leading-snug">
              Enjoy the ones community and get a special welcome reward.
            </h1>
          </div>
  
          <div class="flex flex-col sm:flex-row items-center gap-4 mt-[15px]">
            <input
              type="text"
              placeholder="Email address"
              class="w-[300px] md:w-[430px] h-[51px] px-4 py-2 placeholder-black text-base font-medium border border-gray-300 "
            />
            <button
              class="w-[300px] mx-[10px] sm:w-[120px] h-[51px] bg-white text-black text-base font-medium  hover:bg-gray-200 transition"
            >
              Sign Up
            </button>
          </div>
        </div>
  
        <div>
          <ul class="flex flex-col sm:flex-row justify-center md:justify-evenly gap-6 md:gap-12 pt-6">
            <li v-for="item in footer_options" :key="item.name">
              <NuxtLink :to="item.path" class="flex flex-col items-center cursor-pointer">
                <img :src="item.icon" class="w-6 h-6 mb-2" />
                <span class="text-base font-semibold hover:text-[#9C71FC]">
                  {{ item.name }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
  
      <div class="h-[42px] bg-[#E2E2E5] flex justify-center items-center">
        <img src="/icons/bank_list.png" alt="Bank List" class="w-[200px] md:w-[341px]" />
      </div>
    </div>
  </template>
  
  <script setup>
  const footer_options = ref([
    { name: "Secure Checkout", icon: "/icons/Frame.png", path: "/" },
    { name: "Responsible Shipping", icon: "/icons/Frame-2.png", path: "/shipping" },
    { name: "Pick up in Store", icon: "/icons/Frame-1.png", path: "/" },
    { name: "Store Appointments", icon: "/icons/Frame-3.png", path: "/" }
  ]);
  </script>
  