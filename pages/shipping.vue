<template>
  <div class="bg-white w-full  flex justify-center">
    <div class="pt-40 pb-20 w-[80%] sm:w-[65%] max-w-4xl flex flex-col gap-6">
      <h1 class="font-semibold text-2xl sm:text-3xl sm:text-4xl text-black mb-2">
        Shipping Information
      </h1>

      <base-input v-model="form.name" name="fullname" label="Your Full Name" wrapper-classes="w-full" />
      <base-input v-model="form.phoneno" name="phoneno" label="Phone No" wrapper-classes="w-full" />
      <base-input v-model="form.email" name="email" label="Email" rules="required|email" wrapper-classes="w-full" />
      <base-input v-model="form.addressline1" name="addressline1" label="Address Line 1" wrapper-classes="w-full" />
      <base-input v-model="form.addressline2" name="addressline2" label="Address Line 2" wrapper-classes="w-full" />
      <base-input v-model="form.zipcode" name="zipcode" label="Zip Code" wrapper-classes="w-full" />
      <!-- <base-input v-model="form.country" name="country" label="Country" wrapper-classes="w-full" /> -->
      <label for="country" class="text-base font-medium">Country</label>
      <select v-model="form.country" id="country"
        class="h-[51px] px-[20px] bg-white border   focus:ring-1 focus:ring-gray-400  outline-none w-full">
        <option disabled value="">Please select one</option>
        <option v-for="country in countries" :key="country.code">
          {{ country.name }}
        </option>
      </select>

      <base-button theme="default_black" type="primary" @click="$router.push('/bag')" class="w-[180px]">
        Continue
      </base-button>
    </div>
  </div>
</template>

<script setup>

const countries = ref([])
onMounted(async () => {
  try {
    const res = await fetch('/countries.json')
    if (!res.ok) throw new Error('Failed to load db.json')
    countries.value = await res.json()
  } catch (err) {
    console.error('Error loading countries:', err)
  }
})
const form = ref({
  name: '',
  phoneno: '',
  email: '',
  addressline1: '',
  addressline2: '',
  zipcode: '',
  country: '',
});
</script>