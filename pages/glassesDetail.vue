<template>
    <div class="bg-white py-[90px] ">
        <div class=" w-full h-[40px] flex flex-row  bg-[#F5F5F5] items-center justify-center ">
            <span class="font-semibold text-base">50% off Lens Upgrades (Code: Lense50)</span>
        </div>
        <div class="px-20 flex flex-row mt-10">

            <div class="w-[40%]">
                <div class="bg-[#F5F5F5]  h-[400px] flex items-center justify-center">
                    <img src="/icons/glass_detailpage.png" alt="glasses image"
                        class="max-h-full max-w-full object-contain">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-[5px]">
                    <img src="/icons/d1.png" alt="glasses image" class="w-full h-full object-cover">
                    <img src="/icons/d3.png" alt="glasses image" class="w-full h-full object-cover">
                    <img src="/icons/d2.png" alt="glasses image" class="w-full h-full object-cover">
                    <img src="/icons/d4.png" alt="glasses image" class="w-full h-full object-cover">
                </div>
                <div class="flex flex-row justify-center mt-2">
                    <base-button theme="link" type="blackunderline" @click="handleAdminLogin2" class="w-[80px]">
                        View More
                    </base-button>
                </div>
            </div>

            <div class="w-[60%] ml-8 flex flex-col gap-2">
                <span class="text-4xl font-semibold">Oakley 009417 Holbrook XL</span>
                <StarRating :modelValue="4.7" />
                <div class="flex flex-row  items-center gap-4">
                    <span class="font-semibold text-2xl ">$224</span>
                    <div
                        class="bg-[#EAB02F] flex flex-row w-[107px] h-[24px] rounded-sm justify-center items-center gap-2">
                        <img src="/icons/whitetick.png" alt="" class="w-[11px] h-[7.5px]">
                        <span class="text-xs font-normal text-[#FFFFFF]">Price Match</span>
                    </div>
                </div>
                <span class="text-2xl font-semibold mt-6 mb-2">Choose frame color</span>
                <div class="flex flex-row gap-2 mb-4">
                    <img src="/icons/gg5.png" alt="1">
                    <img src="/icons/gg2.png" alt="2">
                    <img src="/icons/gg3.png" alt="3">
                    <img src="/icons/gg4.png" alt="4">
                    <img src="/icons/gg1.png" alt="5">
                </div>
                <div class="flex flex-row gap-2 items-center">
                    <span class="text-base font-normal">Pay over time with <b>Klarna, PayPal</b> or <b>Affirm</b></span>
                    <img src="/icons/questionmark.png" class="size-[16px]">
                </div>
                <div>
                    <div class="flex flex-row gap-2 items-center">
                        <img src="/icons/blacktick.png" class="h-[7.5px] w-[11px]">
                        <span class="text-base font-normal">Prescription eligible</span>
                    </div>
                    <div class="flex flex-row gap-2 items-center">
                        <img src="/icons/blacktick.png" class="h-[7.5px] w-[11px]">
                        <span class="text-base font-normal">Free shipping and returns</span>
                        <img src="/icons/questionmark.png" class="size-[16px]">
                    </div>
                    <div class="flex flex-row gap-2 items-center">
                        <img src="/icons/blacktick.png" class="h-[7.5px] w-[11px]">
                        <span class="text-base font-normal">100% money back guaranteed</span>
                        <img src="/icons/questionmark.png" class="size-[16px]">
                    </div>
                </div>
                <div class="flex flex-row gap-10 items-center my-6">
                    <span class="text-base  font-medium"><b>Size:</b> Extra Large</span>
                    <base-button theme="link" type="blackunderline" @click="" class="w-[106px]">
                        Find Your Size
                    </base-button>
                </div>
                <div class="flex flex-row gap-2 mb-4">
                    <input id="default-checkbox" type="checkbox" value="" class="size-6 ">
                    <span class=" flex flex-row text-justify">
                        By clicking this box, I confirm that the prescription values entered above are taken from a
                        unexpired written prescription issued to me, signed by a licensed optometrist or
                        ophthalmologist.
                    </span>
                </div>
                <base-button theme="default_black" type="primary" @click="">
                    Add to Cart
                </base-button>
                <base-button theme="ghost" type="primary" @click="">
                    Select Lenses
                </base-button>
                <div class="mt-10">
                    <span class="text-2xl font-semibold">Vision information</span>
                    <div class="flex flex-row items-center gap-20 pt-4">
                        <div class="flex items-center ">
                            <input checked id="default-radio-1" type="radio" name="default-radio" class="size-[18px]" />

                            <label for="default-radio-1" class="ms-2 text-base font-normal ">Single vision</label>
                        </div>
                        <div class="flex items-center">
                            <input  id="default-radio-2" type="radio" value="" name="default-radio" class="size-[18px] ">
                            <label for="default-radio-2" class="ms-2 text-base font-normal ">Progressive vision</label>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col  gap-2 mt-8">
                <span class="text-2xl font-semibold">Enter your prescription</span>
                <span class="text-base font-normal text-[#818A8F]">Add you prescription values, we’ll show you the perfect lens for your vision needs.</span>
                <div class="flex items-center gap-2"><span class="text-lg font-semibold">How to read your prescription</span><img src="/icons/i.png" class="size-[16px]"></div>
                <span class="text-base font-normal ml-8">Same prescription for both eyes</span>
 
                </div>

                <!-- main second div end-->
            </div>
        </div>
    </div>
</template>
<script setup>
const rating = ref(2);

</script>

<!-- <StarRating :modelValue="4.5" />
<StarRating :modelValue="rating" :readonly="false" @update:modelValue="updateRating" /> -->
