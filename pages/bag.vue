<template>
  <div class="bg-white py-[90px]">
    <div
      class="w-full h-[40px] flex flex-row bg-[#E7F2ED] items-center justify-center"
    >
      <span class="font-semibold text-xs sm:text-base text-[#08833D]"
        >39% - You saved $285.00</span
      >
    </div>

    <div
      class="px-8 sm:px-10 md:px-6 lg:px-20 flex flex flex-col md:flex-row mt-10 gap-8"
    >
      <!-- first div -->
      <div class="md:w-[60%] lg:w-[70%]">
        <span class="font-semibold text-4xl">Bag</span>
        <div class="flex gap-2 items-start mt-4">
          <div class="bg-[#F6F6F6] size-[106px] flex items-center">
            <img :src="selectedFrame?.url" alt="hello" />
          </div>

          <div class="flex flex-col gap-2">
            <div
              class="w-[110px] sm:w-[126px] h-[50px] border border-[#000000] flex justify-evenly items-center"
            >
              <DeleteIcon />
              <div
                class="relative flex justify-between items-center cursor-pointer"
                @click="toggleDropdown_2('pd_2')"
              >
                <span class="text-base font-normal mr-4">{{
                  selected_2.pd_2 || "1"
                }}</span>
                <Dropdown2_Icon />

                <!-- Dropdown menu -->
                <div
                  v-if="activeDropdown_2 === 'pd_2'"
                  class="absolute left-0 top-full mt-2 w-28 bg-white shadow-md border border-gray-200 rounded z-10"
                >
                  <button
                    v-for="option in pdOptions_2"
                    :key="option"
                    @click.stop="selectOption_2('pd_2', option)"
                    class="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    {{ option }}
                  </button>
                </div>
              </div>
            </div>
            <div
              class="w-[110px] sm:w-[124px] h-[23px] bg-[#F6F6F6] text-center"
            >
              <span class="text-sm font-medium">PRESCRIPTION</span>
            </div>
          </div>

          <div
            class="size-[50px] border border-[#000000] rounded-full flex items-center justify-center"
          >
            <button class="size-[18px]" @click="toggleFavorite">
              <RedFavouriteIcon v-if="isFavorite" />
              <FavouriteIcon v-else />
            </button>
          </div>
        </div>
        <div class="mt-6 lg:mt-0 lg:ml-[120px]">
          <div
            class="flex justify-between font-semibold text-2xl sm:text-4xl md:text-2xl lg:text-4xl"
          >
            <span class="">{{ selectedProductName }}</span>
            <span class="sm:mr-10">${{ selectedProductPrice }}</span>
          </div>
          <div class="flex flex-col gap-2 mt-10">
            <span class="font-semibold text-2xl mb-4">Frame Description</span>
            <div
              v-for="(item, index) in frameDescription"
              :key="index"
              class="flex text-sm sm:text-base"
            >
              <span class="font-semibold w-[130px] sm:w-40">{{
                item.label
              }}</span>
              <span v-if="!item.isColor" class="font-normal">
            {{ item.value }}
          </span>
          <span
            v-else
            class="w-[40px] h-[20px] "
            :style="{ backgroundColor: item.value }"
          ></span>
            </div>
          </div>
          <div class="flex flex-col gap-2 mt-10">
            <span class="font-semibold text-2xl mb-4">Product Dimensions</span>
            <div
              v-for="(item, index) in productDescription"
              :key="index"
              class="flex text-sm sm:text-base"
            >
              <span class="font-semibold w-[130px] sm:w-40">{{
                item.label
              }}</span>
              <span class="font-normal">{{ item.value }}</span>
            </div>
          </div>
          <div class="flex flex-col gap-2 mt-10">
            <span class="font-semibold text-2xl mb-4">Lens Description</span>
            <div
              v-for="(item, index) in lensDescription"
              :key="index"
              class="flex text-sm sm:text-base"
            >
              <span class="font-semibold w-60">{{ item.label}}</span>
              <span class="font-normal w-full ">{{ item.value }}</span>
            </div>
          </div>
          <hr class="my-10" />

          <div class="flex justify-between">
            <div class="w-[60%] lg-w-[352px]">
              <p class="text-sm font-normal text-justify">
                Add Unlimited Number Of Repairs/Replacement Plan (Future Claim
                Requires Copay When Applicable)
                <a
                  @click=""
                  class="border-b border-black font-semibold cursor-pointer"
                >
                  Learn More
                </a>
              </p>
            </div>

            <div class="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span class="text-sm sm:text-base font-semibold">$40.00</span>
              <button
                @click="isOn = !isOn"
                :class="[
                  'w-10 h-6 flex items-center rounded-full p-1 transition-colors duration-300',
                  isOn ? 'bg-green-500' : 'bg-gray-300',
                ]"
              >
                <div
                  :class="[
                    'bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300',
                    isOn ? 'translate-x-4' : 'translate-x-0',
                  ]"
                ></div>
              </button>
            </div>
          </div>
        </div>

        <!-- first div end -->
      </div>

      <!-- second div for complete paymentbg- -->
      <div class="md:w-[30%] h-full flex justify-center mt-10 md:mt-0">
        <div
          class="bg-[#F5F5F5] h-full w-full md:w-auto lg:w-[400px] p-4 sm:p-6 md:p-4 lg:p-6 flex flex-col gap-2"
        >
          <div class="w-full">
            <!-- Toggle Button -->
            <div
              class="bg-[#FEFEFE] h-[50px] flex px-4 items-center justify-between cursor-pointer select-none"
              @click="isOpen = !isOpen"
            >
              <span class="text-base font-normal">ADD YOUR PROMO CODE</span>
              <Dropdown2_Icon :class="{ 'transform rotate-180': isOpen }" />
            </div>

            <!-- Dropdown Content -->
            <div
              class="overflow-hidden transition-all duration-200 ease-in-out"
              :class="{
                'max-h-0': !isOpen,
                'max-h-[150px]': isOpen,
              }"
            >
              <div class="mt-2 p-4 bg-[#FEFEFE]">
                <input
                  v-model="promoCode"
                  type="text"
                  placeholder="Enter promo code"
                  class="w-full h-[50px] p-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
                <base-button
                  label="Apply Code"
                  theme="default_black"
                  type="primary"
                  @click="applyPromo"
                  class="mt-4 w-full"
                />
              </div>
            </div>
          </div>
          <div
            class="bg-[#FEFEFE] h-[50px] flex px-4 items-center justify-between"
          >
            <span class="text-base font-normal">USE INSURANCE</span>
            <button
              @click="isInsuranceOn = !isInsuranceOn"
              :class="[
                'w-10 h-6 flex items-center rounded-full p-1 transition-colors duration-300',
                isInsuranceOn ? 'bg-green-500' : 'bg-gray-300',
              ]"
            >
              <div
                :class="[
                  'bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300',
                  isInsuranceOn ? 'translate-x-4' : 'translate-x-0',
                ]"
              ></div>
            </button>
          </div>

          <div class="bg-[#FEFEFE] h-auto px-4 py-2">
            <div class="flex flex-col gap-3 py-2 text-base font-normal h-full">
              <div
                v-for="(item, index) in orderSummary"
                :key="index"
                class="flex justify-between"
              >
                <span>{{ item.label }}</span>
                <span>{{ item.value }}</span>
              </div>

              <div class="flex justify-between">
                <span class="font-semibold">
                  Total
                  <span class="text-gray-400 text-xs font-normal"
                    >(excl tax)</span
                  >
                </span>
                <span class="font-semibold">${{ selectedProductPrice }}</span>
              </div>

              <span
                class="font-normal text-base text-[#08833D] text-center mt-2"
                >You saved $285.00 in total</span
              >

              <span class="font-normal text-base text-center text-center">
                Or, pay over time in interest-free instalments with: Apple Pay,
                Affirm, Klarna or PayPal.
              </span>

              <base-button
                label="Complete Order"
                theme="default_color"
                type="red"
                @click=""
                class="w-full mt-2"
              />

              <span class="text-sm font-normal text-center"
                >Or use instant check out with:</span
              >

              <base-button
                theme="default_color"
                type="yellow"
                @click=""
                class="w-full"
              >
                <template #icon>
                  <Paypal_Icon />
                  <span class="text-[#507E8E] text-lg font-medium">PayPal</span>
                </template>
              </base-button>

              <base-button
                theme="default_color"
                type="green"
                @click=""
                class="w-full"
              >
                <span
                  class="flex items-center gap-2 mr-6 text-base md:text-sm lg:text-base"
                >
                  <CheckIcon /> Verify with</span
                >
                <span
                  class="flex items-center text-base md:text-sm lg:text-base"
                >
                  <!-- <img src="/icons/ID.png" alt="" class="size-4 " /> -->
                  <ID_Icon />
                  me
                </span>
              </base-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
const activeDropdown_2 = ref(null);
const isOn = ref(false);
const isInsuranceOn = ref(false);
const isOpen = ref(false);
const promoCode = ref("");
const applyPromo = () => {
  console.log("Applying promo code:", promoCode.value);
};

import { useProductsStore } from "~/store/products";
const productStore = useProductsStore();
const selectedProductName = computed(() => productStore.selectedProductName);
const selectedShape = computed(() => productStore.selectedShape);
const selectedFrame = computed(() => productStore.selectedFrame);
const selectedMaterial = computed(() => productStore.selectedMaterial);
const measurements = computed(() => productStore.selectedMeasurements);
const selectedVision = computed(() => productStore.selectedVision);
const selectedLens = computed(() => productStore.selectedLens);
const selectedProductPrice = computed(() => productStore.selectedProductPrice);

const selected_2 = reactive({
  pd_2: null,
});

const pdOptions_2 = ["1", "2", "3", "4"];

function toggleDropdown_2(field) {
  activeDropdown_2.value = activeDropdown_2.value === field ? null : field;
}

function selectOption_2(field, value) {
  selected_2[field] = value;
  activeDropdown_2.value = null;
}

const isFavorite = ref(false);

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value;
  // You could also emit an event here to notify the parent component
  // emit('favorite-toggle', isFavorite.value)
};

const frameDescription = [
  { label: "Frame shape", value: selectedShape },
  { label: "Frame color", value: selectedFrame.value?.color, isColor: true },
  { label: "Frame material", value: selectedMaterial },
];
const productDescription = computed(() => [
  {
    label: "Lens width",
    value: measurements.value?.lensWidth
      ? `${measurements.value.lensWidth.value} ${measurements.value.lensWidth.unit}`
      : "N/A",
  },
  {
    label: "Lens height",
    value: measurements.value?.lensHeight
      ? `${measurements.value.lensHeight.value} ${measurements.value.lensHeight.unit}`
      : "N/A",
  },
  {
    label: "Bridge width",
    value: measurements.value?.bridgeWidth
      ? `${measurements.value.bridgeWidth.value} ${measurements.value.bridgeWidth.unit}`
      : "N/A",
  },
  {
    label: "Temple length",
    value: measurements.value?.templeLength
      ? `${measurements.value.templeLength.value} ${measurements.value.templeLength.unit}`
      : "N/A",
  },
]);
const lensDescription = [
  { label: "Vision need", value: selectedVision },
  { label: "Color", value: selectedLens },
  {
    label: "Finishings",
    value:
      "Anti-reflective and anti-smudge treatments, Scratch-resistant treatment",
  },
  {
    label: "Protection plan",
    value: "No, I don't want to purchase the protection plan",
  },
];
</script>
