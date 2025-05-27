<template>
    <div class="bg-[#FAFAFA]  w-screen h-screen">
        <div class="w-full h-[61px] bg-[#FFFFFF] flex items-center justify-between  px-6 sm:px-10">
            <span class="text-lg font-bold">Glass Fit</span>
            <div class="flex items-center gap-2 sm:gap-4">
                <button class="flex items-center gap-2 sm:gap-4" @click="LogoutAdmin">
                    <LogoutIcon/>
                    <span class="text-sm font-normal">Logout</span>
                </button>
                <PersonImage/>
            </div>
        </div>

        <div class="px-3 sm:px-10 mt-6 flex flex-col gap-6  sm:gap-4 w-full">

            <div class="flex items-center justify-between ">
                <span class="text-xl sm:text-3xl font-bold">Products</span>
                <button @click="onAddProductClick"
                    class="rounded-lg bg-[#000000] text-[#FFFFFF] border-none flex items-center gap-[8px] py-[10px] px-[16px] transition duration-300 ease-in-out hover:scale-95">
                    <PlusIcon color="white" />
                    <span class="text-sm font-medium">Add Product</span>
                </button>
            </div>

            <div class="w-full flex gap-2">
                <base-input v-model="search" name="search" wrapper-classes="w-[90%]">
                    <template #prefix>
                        <SearchIcon color="#667085" />
                        <span class="font-normal text-base text-[#667085]">Search</span>
                    </template>
                </base-input>
                <base-button theme="default_white" type="primary" @click="">
                    <template #prefix>
                        <Filter2_Icon/>
                    </template>
                    Filters
                </base-button>
            </div>

            <ProductTable :products="products" @edit="handleEdit" @delete="handleDelete" />
        </div>

        <BaseDrawer ref="Drawer" title="Add New Product" width="">

            <div class="flex flex-col gap-3">
                <base-input v-model="productname" name="productname" label="Product Name" rules="required" />
                <base-input v-model="productprice" name="productprice" label="Product Price" rules="required" />
                <div>
                    <span class="text-base font-medium">Frame Color</span>
                    <ImageUploader v-model="frameColors" :show-color-picker="true" />
                </div>
                <span class="text-base font-medium">Product Size</span>
                <div class="flex flex-wrap gap-2 items-center">
                    <button v-for="size in sizes" :key="size" @click="toggleSize(size)" :class="[
                        'rounded-[30px] w-auto h-[28px] px-4 border font-medium text-sm',
                        selectedSizes.includes(size) ? 'bg-[#E5E5E5] text-black' : 'bg-white text-black'
                    ]">
                        {{ size }}
                    </button>
                </div>
                <div>
                    <span class="text-base font-medium">Upload Photo</span>
                    <ImageUploader v-model="uploadPhotos" :showColorPicker="false" />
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
                                <input v-model="measurements.lensWidth" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_4.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Lens Height</label>
                            <div class="relative w-full">
                                <input v-model="measurements.lensHeight" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_3.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Bridge Width</label>
                            <div class="relative w-full">
                                <input v-model="measurements.bridgeWidth" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                                <img src="/icons/frame_measure_2.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Temple Length</label>
                            <div class="relative w-full">
                                <input v-model="measurements.templeLength" type="text"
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
                        <GlobalDropdown label="Shape" v-model="selectedShape" :options="shapeOptions" />

                        <GlobalDropdown label="Spring Hinges" v-model="selectedSpringHinges"
                            :options="springHingesOptions" />


                        <GlobalDropdown label="Progressive/Bifocal eligible" v-model="selectedPB"
                            :options="pbOptions" />
                        <div>
                            <label class="block mb-1 text-base font-medium">Color</label>
                            <input type="text" v-model="color"
                                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                        </div>

                        <GlobalDropdown label="Gender" v-model="selectedGender" :options="genderOptions" />
                        <div>
                            <label class="block mb-1 text-base font-medium">Type</label>
                            <input type="text" v-model="type"
                                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none " />
                        </div>

                        <GlobalDropdown label="Lens Feature" v-model="selectedLensFeature"
                            :options="lensFeatureOptions" />

                        <GlobalDropdown label="Polarized" v-model="selectedPolarized" :options="polarizedOptions" />
                    </div>
                </div>

            </div>

            <template #footer>
                <div class="flex items-center gap-4 ">
                    <base-button label="Add Product" theme="default_black" type="primary" @click="CreateProduct" />
                    <base-button label="Cancel" theme="ghost" type="primary" @click="Drawer.closeSidebar()" />
                </div>
            </template>
        </BaseDrawer>

    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAdminAuthStore } from "~/store/admin_auth";
import { useProductsStore } from "~/store/products";
const adminAuthStore = useAdminAuthStore();
const productStore = useProductsStore();
import { useRouter } from 'vue-router'
const router = useRouter()
const isLoggingOut = ref(false);
definePageMeta({
    layout: 'empty',
});


function switchToLogin() {
    router.push('/login')

};

const LogoutAdmin = async () => {
    const { $toast } = useNuxtApp();

    try {
        isLoggingOut.value = true;
        const response = await adminAuthStore.logoutAdmin();

        if (response.status === 200) {
            $toast.success(response?.data?.message, {
                autoClose: 2000,
            });
            setTimeout(() => {
                switchToLogin();
            }, 2000);
        } else {
        }
    } catch (error) {
        $toast.error(error || "Error during admin logout");
    } finally {
        isLoggingOut.value = false;
    }
};


const products = ref([
    {
        id: 1,
        name: 'Oakley 009417 Holbrook XL',
        price: 224,
        colors: ['#7CC6F4', '#FFFFFF'],
        sizes: ['Small', 'Medium', 'XL', 'XXL'],
        createdAt: '22/04/2025, 10:5 AM',
        sales: 1354,
        icon: '/icons/g1.png',
    },
    {
        id: 2,
        name: 'Radiant Sight Frames',
        price: 52,
        colors: ['#000000', '#D9D9D9'],
        sizes: ['Medium', 'XL', 'XXL'],
        createdAt: '22/04/2025, 10:5 AM',
        sales: 1354,
        icon: '/icons/gg1.png',

    },
    {
        id: 3,
        name: 'Pure Focus Eyewear',
        price: 50,
        colors: ['#E9F3E3', '#FFD6E8', '#C1E5FF', '#B8B8FF'],
        sizes: ['Small', 'Medium'],
        createdAt: '22/04/2025, 10:5 AM',
        sales: 1354,
        icon: '/icons/g3.png',
    }
])

const handleEdit = (product) => {
    console.log("Edit:", product);
};

const handleDelete = (product) => {
    console.log("Delete:", product);
};



const frameColors = ref([]);
const uploadPhotos = ref([]);
const frames = ref([]);
const frameColorsList = ref([]);
// watch(frameColors, (newValue) => {
//   frames.value = newValue.map(item => item.file);
//   frameColorsList.value = newValue.map(item => item.color);
// }, { deep: true });

const uploadData = computed(() => {
  return frameColors.value.map(item => ({
    imageData: item.base64, // Base64 encoded image
    color: item.color      // Associated color
  }));
});



const search = ref('');
const productname = ref('');
const productprice = ref('');
const description = ref('');
const size = ref('');
const material = ref('');
const color = ref('');
const type = ref('');

const measurements = ref({
    lensWidth: '',
    lensHeight: '',
    bridgeWidth: '',
    templeLength: '',
});



const Drawer = ref(null);

const sizes = ['small', 'medium', 'large', 'XL', 'XXL'];
const selectedSizes = ref([]);

const shapeOptions = ['Square', 'Rectangle', 'Circle']
const springHingesOptions = ['Yes', 'No']
const pbOptions = ['Yes', 'No']
const genderOptions = ['Male', 'Female']
const lensFeatureOptions = ['Square', 'Circle']
const polarizedOptions = ['Yes', 'No']


const selectedShape = ref(null)
const selectedSpringHinges = ref(null)
const selectedPB = ref(null)
const selectedGender = ref(null)
const selectedLensFeature = ref(null)
const selectedPolarized = ref(null)

// function CreateProduct() {
// Drawer.value.closeSidebar();
// console.log('product name', productname.value);
// console.log('product price', productprice.value);
// console.log('frame size', selectedSizes.value);
// console.log('product desc', description.value);
// console.log('product lens width', lensWidth.value);
// console.log('product lens height', lensHeight.value);
// console.log('product bridge width', bridgeWidth.value);
// console.log('product temple length', templeLength.value);
// console.log('product desc', size.value);
// console.log('product material', material.value);
// console.log('product shape', selectedShape.value);
// console.log('product spring hinges', selectedSpringHinges.value);
// console.log('product PB', selectedPB.value);
// console.log('product color', color.value);
// console.log('product gender', selectedGender.value);
// console.log('product type', type.value);
// console.log('product lens feature', selectedLensFeature.value);
// console.log('product polarized', selectedPolarized.value);
// console.log('product frame color', frameColors);
// console.log('product photos', uploadPhotos);

// };

const isCreatingProduct = ref(false);

const CreateProduct = async () => {
    console.log('frame image and color',frameColors.value);
    console.log('uploaded photos',uploadPhotos.value);
    console.log('frame images and color',uploadData.value);
    const { $toast } = useNuxtApp();
    try {
        isCreatingProduct.value = true;
        const payload = {
            name: productname.value,
            price: productprice.value,
            description: description.value,
            sizes: selectedSizes.value,
            measurements: measurements.value,
            size: size.value,
            material: material.value,
            shape: selectedShape.value,
            springHinges: selectedSpringHinges.value,
            progressiveEligible: selectedPB.value,
            gender: selectedGender.value,
            frameType: type.value,
            lensFeature: selectedLensFeature.value,
            polarized: selectedPolarized.value,
            frameColor: frameColorsList.value,
            photos: uploadPhotos.value,
            frame: frames.value,

        };
        const response = await productStore.createProduct(payload);
        console.log(response)
        console.log(payload)

        if (response.status === 201) {
            console.log("Product Created successful:", response);
            $toast.success(response?.data?.message, {
                autoClose: 3000,
            });
            Drawer.value.closeSidebar();
            resetProductForm();


        } else {
            // console.log("Product Creation failed:", response.response.data.message);
            $toast.error(response?.response?.data?.message);

        }
    } catch (error) {
        // console.error("Error during Product Creation", error);
        $toast.error(error || "Error during Product Creation");

    } finally {
        isCreatingProduct.value = false;
    }
};







function resetProductForm() {
    productname.value = '';
    productprice.value = '';
    description.value = '';
    // measurements.value = '';
    size.value = '';
    material.value = '';
    color.value = '';
    type.value = '';

    frameColors.value = [];
    uploadPhotos.value = [];

    selectedSizes.value = [];

    selectedShape.value = null;
    selectedSpringHinges.value = null;
    selectedPB.value = null;
    selectedGender.value = null;
    selectedLensFeature.value = null;
    selectedPolarized.value = null;
}

function onAddProductClick() {
    resetProductForm();
    Drawer.value.openSidebar();
}

function toggleSize(size) {
    const index = selectedSizes.value.indexOf(size);
    if (index === -1) {
        selectedSizes.value.push(size);
    } else {
        selectedSizes.value.splice(index, 1);
    }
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
