<template>
  <div>
    <div class="h-auto sm:h-[450px] bg-[#F2F2F2]  px-4 sm:px-8 lg:px-16 py-8 flex flex-col justify-evenly">

      <div class="flex flex-col md:flex-row items-center md:items-start justify-evenly gap-6 md:gap-4 lg:gap-12 ">

        <span class="text-2xl sm:text-[30px] lg:text-4xl font-bold leading-snug w-[90%] md:w-[50%]">
          Enjoy the ones community and get a special welcome reward.
        </span>

        <div class="flex flex-col sm:flex-row  gap-2 md:gap-4 mt-[15px] md:mt-0  w-[80%] md:w-[50%] items-center">
          <base-input v-model="email" name="email" placeholder="Email address" rules="required|email"
            wrapper-classes="w-[90%] sm:w-[75%] lg:w-[430px]" />
          <base-button label="Sign Up" theme="default_white" type="primary" @click="" class=" w-[90%] sm:w-[25%]  lg:w-[100px]  " />
            
        </div>
      </div>

      <div>
        <ul class="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 gap-6 lg:gap-12 pt-12 sm:pt-6  ">
          <li v-for="item in footer_options" :key="item.name">
            <div class="flex flex-col items-center ">
              <img :src="item.icon" class="w-6 h-6 mb-2" />
              <span class="text-base font-semibold ">
                {{ item.name }}
              </span>
            </div>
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
import { ref } from 'vue';

const email = ref('');
const footer_options = ref([
  { name: "Secure Checkout", icon: "/icons/Frame.png" },
  { name: "Responsible Shipping", icon: "/icons/Frame-2.png" },
  { name: "Pick up in Store", icon: "/icons/Frame-1.png" },
  { name: "Store Appointments", icon: "/icons/Frame-3.png" }
]);
</script>