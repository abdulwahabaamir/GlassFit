<template>
  <div class="pt-[130px] pb-20 flex justify-center w-full">
    <div class="w-[80%] sm:w-[70%] md:w-[65%] lg:w-[60%] flex flex-col gap-2">
      <span class="text-2xl md:text-4xl font-semibold"
        >Review your selections</span
      >
      <span class="text-base font-normal text-justify"
        >Etched with the logo and perfectly cut to fit your frame. Enhanced UV
        protection on both sides. A scratch-resistant, anti-reflective coating
        included.</span
      >
     <span class="text-2xl font-semibold mt-6">Frame</span>

      <span class="text-base font-normal">{{ selectedProductName }}</span>

      <hr class="my-4" />
      <div class="flex flex-col gap-2">
        <span class="font-semibold text-2xl mb-4">Frame Description</span>
        <div
          v-for="(item, index) in frameDescription"
          :key="index"
          class="flex text-sm sm:text-base"
        >
          <span class="font-semibold w-[130px] sm:w-40">{{ item.label }}</span>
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

      <div class="flex flex-col gap-2 mt-6">
        <span class="font-semibold text-2xl mb-4">Product Dimensions</span>
        <div
          v-for="(item, index) in productDescription"
          :key="index"
          class="flex text-sm sm:text-base"
        >
          <span class="font-semibold w-[130px] sm:w-40">{{ item.label }}</span>
          <span class="font-normal">{{ item.value }}</span>
        </div>
      </div>

      <span class="text-2xl font-semibold mt-6 mb-4">Lenses</span>
      <div class="flex flex-col gap-4 sm:gap-2 text-sm sm:text-base">
        <div v-for="(item, index) in LensDetails" :key="index" class="flex">
          <div class="font-semibold w-60">{{ item.label }}</div>
          <div class="font-normal w-full ">{{ item.value }}</div>
        </div>
      </div>

      <hr class="my-4" />
      <div class="flex justify-between mb-2">
        <span class="text-2xl font-semibold">Total</span>
        <span class="font-semibold text-2xl">${{ selectedProductPrice }}</span>
      </div>
      <span class="text-base font-normal text-justify"
        >Pay over time in interest-free instalments with PayPal, Klarna or
        Affirm.
        <a @click="" class="border-b border-black font-semibold cursor-pointer">
          Learn More
        </a></span
      >
      <div class="flex flex-col sm:flex-row gap-4 py-8">
        <base-button
          label="Continue"
          theme="default_black"
          type="primary"
          @click="$router.push('/shipping')"
          class="w-full sm:w-[180px]"
        />
        <base-button
          label="Edit Information"
          theme="ghost"
          type="primary"
          @click=""
          class="w-full sm:w-[180px]"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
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




const frameDescription = computed(()=> [
  { label: "Frame shape", value: selectedShape },
  { label: "Frame color", value: selectedFrame.value?.color, isColor: true },
  { label: "Frame material", value: selectedMaterial },
]);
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

const LensDetails = computed(()=> [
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
]);
</script>
