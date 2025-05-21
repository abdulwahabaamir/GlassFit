<template>
  <div class="bg-white w-full  flex justify-center">
    <div class="pt-40 pb-20 w-[80%] sm:w-[65%] max-w-4xl flex flex-col gap-6">
      <h1 class="font-semibold text-2xl sm:text-3xl sm:text-4xl text-black mb-2">
        Shipping Information
      </h1>

      <base-input v-model="form.name" name="fullname" label="Your Full Name" rules="required" />
      <!-- <base-input v-model="form.phoneno" name="phoneno" label="Phone No" rules="required" /> -->
       <!-- <vue-tel-input v-model="form.phoneno" mode="international"></vue-tel-input> -->
      <PhoneInput v-model="form.phoneNumber" />
      <base-input v-model="form.email" name="email" label="Email" rules="required|email" />
      <base-input v-model="form.addressline1" name="addressline1" label="Address Line 1" rules="required" />
      <base-input v-model="form.addressline2" name="addressline2" label="Address Line 2" rules="required" />
      <base-input v-model="form.zipcode" name="zipcode" label="Zip Code" rules="required" />

      
      <div class="relative" @click.stop>
        <label class="block mb-1 text-base font-medium">Select a country</label>

        <button @click="toggleDropdown"
          class="border border-gray-300 flex items-center  p-[20px]  w-full text-left flex justify-between items-center"
          :class="{ 'focus-within:ring-1 focus-within:ring-gray-400': isOpen, 'text-gray-400': !form.country }">
          <span>{{ form.country }}</span>
          <img src="/icons/dropdown2.png" alt="">

        </button>
        <div v-show="isOpen"
          class="absolute z-50  w-full max-h-60 overflow-y-auto bg-white border border-gray-400  shadow-lg">
          <input v-model="searchTerm" type="text" placeholder="Search countries..."
            class="w-full p-3 sticky top-0 bg-white z-10 outline-none" @click.stop />
          <div v-for="country in filteredCountries" :key="country" @click="selectCountry(country)"
            class="p-2.5 hover:bg-gray-100 cursor-pointer" :class="{ 'bg-gray-200': form.country === country }">
            {{ country }}
          </div>
        </div>
      </div>




      <base-button label="Continue" theme="default_black" type="primary" @click="DisplayProductDetail"
        class="w-[180px]" />
      <!-- <base-button label="Continue" theme="default_black" type="primary" @click="$router.push('/bag')"
        class="w-[180px]" /> -->
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getNames } from 'country-list'
import { VueTelInput} from 'vue-tel-input'
import "vue-tel-input/dist/vue-tel-input.css"
const countries = ref([])
const isOpen = ref(false)
const searchTerm = ref('')
const form = ref({
  name: '',
  phoneNumber: '',
  email: '',
  addressline1: '',
  addressline2: '',
  zipcode: '',
  country: '',
});
function DisplayProductDetail() {
  console.log(form.value.name);
  console.log(form.value.phoneNumber);
  console.log(form.value.email);
  console.log(form.value.addressline1);
  console.log(form.value.addressline2);
  console.log(form.value.zipcode);
  console.log(form.value.country);

};

const filteredCountries = computed(() => {
  if (!searchTerm.value) return countries.value
  return countries.value.filter(country =>
    country.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
})

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    searchTerm.value = ''
    document.addEventListener('click', closeDropdown)
  } else {
    document.removeEventListener('click', closeDropdown)
  }
}

const selectCountry = (country) => {
  form.value.country = country
  closeDropdown()
}

const closeDropdown = () => {
  isOpen.value = false
  document.removeEventListener('click', closeDropdown)
}

onMounted(() => {
  countries.value = getNames().sort()
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})


</script>