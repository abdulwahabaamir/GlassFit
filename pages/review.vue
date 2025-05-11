<template>
    <div class="pt-[130px] pb-20 flex justify-center  w-full">
        <div class="w-[80%] sm:w-[70%] md:w-[65%] lg:w-[60%] flex flex-col gap-2">
            <span class="text-2xl md:text-4xl font-semibold">Review your selections</span>
            <span class="text-base font-normal text-justify">Etched with the logo and perfectly cut to fit your frame. Enhanced UV
                protection on both sides. A scratch-resistant, anti-reflective coating included.</span>
            <div class="flex justify-between mt-6">
                <span class="text-2xl font-semibold">Frame</span>
                <span class="font-semibold text-base">$154.00</span>
            </div>

            <span class="text-base font-normal">Oakley Holbrook™ XL</span>

            <hr class="my-4">
            <div class="flex justify-between mb-4">
                <span class="text-2xl font-semibold">Lenses</span>
                <span class="font-semibold text-base">$270.00</span>
            </div>
            <div class="flex flex-col gap-4 sm:gap-2 text-sm sm:text-base">
                <div v-for="(item, index) in productDetails" :key="index" class="flex ">
                    <div class="font-semibold w-60  ">{{ item.label }}</div>
                    <div class="font-normal  w-full text-justify">{{ item.value }}</div>
                </div>
            </div>
            <hr class="  my-4">
            <div class="flex justify-between mb-2">
                <span class="text-2xl font-semibold">Total</span>
                <span class="font-semibold text-2xl">$439.00</span>
            </div>
            <span class="text-base font-normal text-justify">Pay over time in interest-free instalments with PayPal, Klarna or Affirm. <a @click=""
                    class="border-b border-black font-semibold cursor-pointer">
                    Learn More
                </a></span>
            <div class="flex flex-col sm:flex-row gap-4 py-6 items-center">
                <base-button theme="default_black" type="primary" @click="$router.push('/shipping')" class="w-[180px]">
                    Continue
                </base-button>
                <base-button theme="ghost" type="primary" @click="" class="w-[180px]">
                    Edit Information
                </base-button>
            </div>

        </div>
    </div>
</template>

<script setup>
// Example in your script setup
const productDetails = [
    { label: 'Vision need', value: 'Single Vision' },
    { label: 'Prescription', value: "We'll ask for it after the checkout" },
    { label: 'Color', value: 'Polarized Green Classic G-15' },
    { label: 'Lens brand', value: 'Oakley Holbrook™' },
    { label: 'Design', value: 'Oakley Holbrook™' },
    { label: 'Thickness', value: 'Premium - Thin' },
    { label: 'Finishings', value: 'Anti-reflective and anti-smudge treatments, Scratch-resistant treatment' },
    { label: 'Protection plan', value: "No, I don't want to purchase the protection plan" },
]

</script>
