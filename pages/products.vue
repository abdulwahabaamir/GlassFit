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
                <div>
                    <span class="text-base font-medium">Frame Color</span>
                    <ImageUploader v-model="frameColors" />
                </div>
                <span class="text-base font-medium">Product Size</span>
                <div class="flex gap-2 items-center">
                    <button v-for="size in sizes" :key="size" @click="toggleSize(size)" :class="[
                        'rounded-[30px] w-auto h-[28px] px-4 border font-medium text-sm',
                        selectedSizes.includes(size) ? 'bg-[#E5E5E5] text-black' : 'bg-white text-black'
                    ]">
                        {{ size }}
                    </button>
                </div>
                <div>
                    <span class="text-base font-medium">Upload Photo</span>
                    <ImageUploader v-model="uploadPhotos" />
                </div>

                <div>
                    <span class="text-base font-medium">Description</span>
                    <textarea v-model="description"
                        class="border px-[20px] py-[10px] focus:ring-1 focus:ring-gray-400 w-full h-[200px] text-start resize-none outline-none"></textarea>
                </div>


                <div>
                    <h2 class="text-xl sm:text-2xl font-semibold mb-4">Frame measurements</h2>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label class="block mb-1 text-base font-medium">Lens Width</label>
                            <div class="relative w-full">
                                <input v-model="lensWidth" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_4.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Lens Height</label>
                            <div class="relative w-full">
                                <input v-model="lensHeight" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_3.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Bridge Width</label>
                            <div class="relative w-full">
                                <input v-model="bridgeWidth" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_2.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Temple Length</label>
                            <div class="relative w-full">
                                <input v-model="templeLength" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_1.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>
                    </div>

                </div>



                <div>
                    <h2 class="text-xl sm:text-2xl font-semibold mb-4">Frame specs</h2>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                            <label class="block mb-1 text-base font-medium">Size</label>
                            <input type="text" v-model="size"
                                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none ">
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Material</label>
                            <input type="text" v-model="material"
                                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                        </div>

                        <div class="relative ">
                            <label class="block mb-1 text-base font-medium">Shape</label>

                            <div class="border px-5 py-2.5 w-full flex justify-between items-center ">
                                <span class="text-xs sm:text-base font-normal">{{ selectedShape.shapeDropdown ||
                                    'Square'
                                    }}</span>
                                <img src="/icons/dropdown3.png" alt="" class="w-[14px] h-[10px] cursor-pointer"
                                    @click="toggleShapeDropdown('shapeDropdown')" />
                            </div>

                            <div v-if="activeShapeDropdown === 'shapeDropdown'"
                                class="absolute left-0  w-full bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in shapeOptions" :key="option"
                                    @click.stop="selectShape('shapeDropdown', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>


                        <div class="relative ">
                            <label class="block mb-1 text-base font-medium">Spring Hinges</label>

                            <div class="border px-5 py-2.5 w-full flex justify-between items-center ">
                                <span class="text-xs sm:text-base font-normal">{{
                                    selectedSpringHinges.springHingesDropdown ||
                                    'Yes'
                                    }}</span>
                                <img src="/icons/dropdown3.png" alt="" class="w-[14px] h-[10px] cursor-pointer"
                                    @click="toggleSpringHingesDropdown('springHingesDropdown')" />
                            </div>

                            <div v-if="activeSpringHingesDropdown === 'springHingesDropdown'"
                                class="absolute left-0  w-full bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in springHingesOptions" :key="option"
                                    @click.stop="selectSpringHinges('springHingesDropdown', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>


                        <div class="relative ">
                            <label class="block mb-1 text-base font-medium">Progressive/Bifocal Eligible</label>

                            <div class="border px-5 py-2.5 w-full flex justify-between items-center ">
                                <span class="text-xs sm:text-base font-normal">{{ selectedPB.pbDropdown || 'Yes'
                                }}</span>
                                <img src="/icons/dropdown3.png" alt="" class="w-[14px] h-[10px] cursor-pointer"
                                    @click="togglePBDropdown('pbDropdown')" />
                            </div>

                            <div v-if="activePBDropdown === 'pbDropdown'"
                                class="absolute left-0  w-full bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in pbOptions" :key="option"
                                    @click.stop="selectPB('pbDropdown', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Color</label>
                            <input type="text" v-model="color"
                                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                        </div>

                        <div class="relative ">
                            <label class="block mb-1 text-base font-medium">Gender</label>

                            <div class="border px-5 py-2.5 w-full flex justify-between items-center ">
                                <span class="text-xs sm:text-base font-normal">{{ selectedGender.genderDropdown ||
                                    'Male'
                                    }}</span>
                                <img src="/icons/dropdown3.png" alt="" class="w-[14px] h-[10px] cursor-pointer"
                                    @click="toggleGenderDropdown('genderDropdown')" />
                            </div>

                            <div v-if="activeGenderDropdown === 'genderDropdown'"
                                class="absolute left-0  w-full bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in genderOptions" :key="option"
                                    @click.stop="selectGender('genderDropdown', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Type</label>
                            <input type="text" v-model="type"
                                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                        </div>

                        <div class="relative ">
                            <label class="block mb-1 text-base font-medium">Lens Feature</label>

                            <div class="border px-5 py-2.5 w-full flex justify-between items-center ">
                                <span class="text-xs sm:text-base font-normal">{{
                                    selectedLensFeature.lensFeatureDropdown ||
                                    'Squareff'
                                    }}</span>
                                <img src="/icons/dropdown3.png" alt="" class="w-[14px] h-[10px] cursor-pointer"
                                    @click="toggleLensFeatureDropdown('lensFeatureDropdown')" />
                            </div>

                            <div v-if="activeLensFeatureDropdown === 'lensFeatureDropdown'"
                                class="absolute left-0  w-full bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in lensFeatureOptions" :key="option"
                                    @click.stop="selectLensFeature('lensFeatureDropdown', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>

                        <div class="relative">
                            <label class="block mb-1 text-base font-medium">Polarized</label>

                            <div class="border px-5 py-2.5 w-full flex justify-between items-center ">
                                <span class="text-xs sm:text-base font-normal">{{ selectedPolarized.polarizedDropdown ||
                                    'Yes'
                                    }}</span>
                                <img src="/icons/dropdown3.png" alt="" class="w-[14px] h-[10px] cursor-pointer"
                                    @click="togglePolarizedDropdown('polarizedDropdown')" />
                            </div>

                            <div v-if="activePolarizedDropdown === 'polarizedDropdown'"
                                class="absolute left-0  w-full bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in polarizedOptions" :key="option"
                                    @click.stop="selectPolarized('polarizedDropdown', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            <template #footer>
                <div class="flex items-center gap-4 ">
                    <base-button label="Add Product" theme="default_black" type="primary"
                        @click="DisplayProductDetail" />
                    <base-button label="Cancel" theme="ghost" type="primary" @click="Drawer.closeSidebar()" />
                </div>
            </template>
        </BaseDrawer>
    </div>
</template>

<script setup>

const frameColors = ref([]);
const uploadPhotos = ref([]);

definePageMeta({
    layout: 'empty',
});

function DisplayProductDetail() {
    console.log(productname.value);
    console.log(productprice.value);
    console.log(selectedSizes.value);
    console.log(description.value);
    console.log(lensWidth.value);
    console.log(lensHeight.value);
    console.log(bridgeWidth.value);
    console.log(bridgeWidth.value);
    console.log(templeLength.value);
    console.log(size.value);
    console.log(material.value);
    console.log(selectedShape.value);
    console.log(selectedSpringHinges.value);
    console.log(selectedPB.value);
    console.log(color.value);
    console.log(selectedGender.value);
    console.log(type.value);
    console.log(selectedLensFeature.value);
    console.log(selectedPolarized.value);
    console.log(frameColors);
    console.log(uploadPhotos);
};


const search = ref('');
const productname = ref('');
const productprice = ref('');
const description = ref('');
const lensWidth = ref('');
const lensHeight = ref('');
const bridgeWidth = ref('');
const templeLength = ref('');
const size = ref('');
const material = ref('');
const color = ref('');
const type = ref('');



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
}




// 1
const activeShapeDropdown = ref(null);

const selectedShape = reactive({
    shapeDropdown: null,
});

const shapeOptions = ['Square', 'rectangle', 'circle'];

function toggleShapeDropdown(field) {
    activeShapeDropdown.value = activeShapeDropdown.value === field ? null : field;
}

function selectShape(field, value) {
    selectedShape[field] = value;
    activeShapeDropdown.value = null;
}


// 2

const activeSpringHingesDropdown = ref(null);

const selectedSpringHinges = reactive({
    springHingesDropdown: null,
});

const springHingesOptions = ['Yes', 'No'];

function toggleSpringHingesDropdown(field) {
    activeSpringHingesDropdown.value = activeSpringHingesDropdown.value === field ? null : field;
}

function selectSpringHinges(field, value) {
    selectedSpringHinges[field] = value;
    activeSpringHingesDropdown.value = null;
}

// 3
const activePBDropdown = ref(null);

const selectedPB = reactive({
    pbDropdown: null,
});

const pbOptions = ['Yes', 'No'];

function togglePBDropdown(field) {
    activePBDropdown.value = activePBDropdown.value === field ? null : field;
}

function selectPB(field, value) {
    selectedPB[field] = value;
    activePBDropdown.value = null;
}

// 4
const activeGenderDropdown = ref(null);

const selectedGender = reactive({
    genderDropdown: null,
});

const genderOptions = ['Male', 'Female'];

function toggleGenderDropdown(field) {
    activeGenderDropdown.value = activeGenderDropdown.value === field ? null : field;
}

function selectGender(field, value) {
    selectedGender[field] = value;
    activeGenderDropdown.value = null;
}


// 5
const activeLensFeatureDropdown = ref(null);

const selectedLensFeature = reactive({
    lensFeatureDropdown: null,
});

const lensFeatureOptions = ['Square', 'Circle'];

function toggleLensFeatureDropdown(field) {
    activeLensFeatureDropdown.value = activeLensFeatureDropdown.value === field ? null : field;
}

function selectLensFeature(field, value) {
    selectedLensFeature[field] = value;
    activeLensFeatureDropdown.value = null;
}


// 6
const activePolarizedDropdown = ref(null);

const selectedPolarized = reactive({
    polarizedDropdown: null,
});

const polarizedOptions = ['Yes', 'No'];

function togglePolarizedDropdown(field) {
    activePolarizedDropdown.value = activePolarizedDropdown.value === field ? null : field;
}

function selectPolarized(field, value) {
    selectedPolarized[field] = value;
    activePolarizedDropdown.value = null;
}


</script>





<!-- const selectedColor2 = ref('white');
                <div>
                    <h2>Choose a color without package:</h2>
                    <div class="relative size-[21px] rounded-full overflow-hidden">
                        <input type="color" v-model="selectedColor2"
                            class="absolute inset-0 size-full opacity-0 cursor-pointer" />
                        <div class="w-full h-full rounded-full border border-gray-300"
                            :style="{ backgroundColor: selectedColor2 }"></div>
                    </div>
                    <p>Selected Color: {{ selectedColor2 }}</p>
                </div> -->
