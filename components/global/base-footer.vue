<template>
  <div>
    <div class="h-auto md:h-[300px] bg-[#F2F2F2]  px-4 sm:px-8 lg:px-16 py-8 flex flex-col justify-evenly">

      <div class="flex flex-col md:flex-row items-center md:items-start justify-evenly gap-6 md:gap-4 lg:gap-12 ">

        <span class="text-2xl sm:text-[30px] lg:text-4xl font-bold leading-snug w-[90%] md:w-[50%]">
          Enjoy the ones community and get a special welcome reward.
        </span>

        <div class="flex flex-col sm:flex-row  gap-2 md:gap-4 mt-[15px] md:mt-0  w-[80%] md:w-[50%] items-center">
          <base-input v-model="email" name="email" placeholder="Email address" rules="required|email"
            wrapper-classes="w-[90%] sm:w-[75%] lg:w-[430px]" />
          <base-button label="Sign Up" theme="default_white" type="primary" @click=""
            class=" w-[90%] sm:w-[25%]  lg:w-[100px]  " />

        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 gap-6 lg:gap-12 pt-12 sm:pt-6  ">
        <div class="flex flex-col items-center gap-2">
          <SecureCheckoutIcon />
          <span class="text-base font-semibold ">
            Secure Checkout
          </span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <ResponsibleShippingIcon />
          <span class="text-base font-semibold ">
            Responsible Shipping
          </span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <PickUpInStoreIcon />
          <span class="text-base font-semibold ">
            Pick up in Store
          </span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <StoreAppointments />
          <span class="text-base font-semibold ">
            Store Appointments
          </span>
        </div>
      </div>
    </div>

    <div class="h-[42px] bg-[#E2E2E5] flex justify-center items-center">

      <img src="/icons/bank_list.png" alt="Bank List" class="w-[200px] md:w-[341px]" />
      <!-- <PaymentOptionsIcon/> -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const email = ref('');

</script>