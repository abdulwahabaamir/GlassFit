<template>
    <div class="bg-[#F2F2F2]  w-screen h-screen">
        <div class="h-[61px] bg-[#FFFFFF] flex items-center justify-between px-10">
            <span class="text-lg font-bold">Glass Fit</span>
            <div class="flex items-center gap-4">
                <button class="flex items-center gap-4">
                    <img src="/icons/logout.png" alt="" class="size-[12px]">
                    <span class="text-sm font-normal">Logout</span>
                </button>
                <img src="/icons/profileimage.png" alt="" class="size-[36px]">
            </div>
        </div>

        <div class="px-10 mt-6 flex flex-col gap-4">
            <div class="flex items-center justify-between ">
                <span class="text-3xl font-bold">Products</span>
                <base-button theme="default_black" type="primary" @click="Drawer.openSidebar()">
                    <template #prefix>
                        <img src="/icons/plus.png" alt="" class="w-5 h-5" />
                    </template>
                    Add Product
                </base-button>
            </div>
            <div class="w-full flex gap-2">
                <base-input v-model="search" name="search" placeholder="Search" wrapper-classes="w-[90%]">
                    <template #prefix>
                        <img src="/icons/search_Icon.png" alt="" class="size-[15px]">
                    </template>
                </base-input>
                <base-button theme="default_white" type="primary" @click="">
                    <template #prefix>
                        <img src="/icons/Filters_lines.png" alt="" class="size-5" />
                    </template>
                    Filters
                </base-button>
            </div>
        </div>
        <BaseDrawer ref="Drawer" title="Add New Product ">

            <div class="flex flex-col gap-3">
                <base-input v-model="productname" name="productname" label="Product Name" rules="required" />
                <base-input v-model="productprice" name="productprice" label="Product Price" rules="required" />
                <span class="text-base font-medium">Frame Color</span>
                <button class="border border-[#E8EBED] size-[80px] flex items-center justify-center">
                    <img src="/icons/blackplus.png" alt="">
                </button>
                <span class="text-base font-medium">Product Size</span>
                <div class="flex gap-2 items-center">
                    <button v-for="size in sizes" :key="size" @click="toggleSize(size)" :class="[
                        'rounded-[30px] w-auto h-[28px] px-4 border font-semibold text-sm',
                        selectedSizes.includes(size) ? 'bg-[#E5E5E5] text-black' : 'bg-white text-black'
                    ]">
                        {{ size }}
                    </button>
                </div>
                <span class="text-base font-medium">Upload Photo</span>
                <button class="border border-[#E8EBED] size-[80px] flex items-center justify-center">
                    <img src="/icons/blackplus.png" alt="">
                </button>
                <span class="text-base font-medium">Description</span>
            </div>

            <template #footer>
                <div class="flex items-center gap-4 ">
                    <base-button label="Add Product" theme="default_black" type="primary" @click="" />
                    <base-button label="Cancel" theme="ghost" type="primary" @click="Drawer.closeSidebar()" />
                </div>
            </template>
        </BaseDrawer>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'empty',
});

const search = ref('');
const productname = ref('');
const productprice = ref('');
const Drawer = ref(null);


const sizes = ['small', 'medium', 'large', 'XL', 'XXL'];
const selectedSizes = ref([]);

function toggleSize(size) {
    const index = selectedSizes.value.indexOf(size);
    if (index === -1) {
        selectedSizes.value.push(size);
    } else {
        selectedSizes.value.splice(index, 1);
    }
    console.log(selectedSizes.value);
}
</script>