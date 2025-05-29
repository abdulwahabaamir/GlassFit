<template>
    <div class="bg-[#FAFAFA]  w-screen h-screen">
        <div class="w-full h-[61px] bg-[#FFFFFF] flex items-center justify-between  px-6 sm:px-10">
            <span class="text-lg font-bold">Glass Fit</span>
            <div class="flex items-center gap-2 sm:gap-4">
                <button class="flex items-center gap-2 sm:gap-4" @click="LogoutAdmin">
                    <LogoutIcon />
                    <span class="text-sm font-normal">Logout</span>
                </button>
                <PersonImage />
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
                        <Filter2_Icon />
                    </template>
                    Filters
                </base-button>
            </div>

            <ProductTable :products="products" @edit="handleEdit" @delete="handleDelete" />
        </div>

        <BaseDrawer ref="Drawer" title="Add New Product" width="">

            <div class="flex flex-col gap-3">
                <base-input v-model="productname" name="productname" label="Product Name" rules="required" />
                <base-input v-model="productprice" name="productprice" type="number" label="Product Price"
                    rules="required" />
                <div>
                    <span class="text-base font-medium">Frame Color</span>
                    <div class="flex flex-wrap gap-2 mt-4">
                        <div v-for="(frame, index) in frames" :key="index" class="relative">
                            <div class="flex flex-col items-center gap-2">
                                <img :src="frame.preview" class="w-20 h-20 object-cover rounded border" />
                                <div class="flex items-center gap-1">
                                    <input type="color" v-model="frame.color"
                                        class="size-[21px] cursor-pointer rounded-full appearance-none bg-transparent border p-0 overflow-hidden [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-none [&::-webkit-color-swatch-wrapper]:p-0" />
                                </div>
                                <button @click="removeFrame(index)"
                                    class="absolute top-1 right-1 bg-red-500 text-white rounded-full size-3 flex items-center justify-center text-xs transform translate-x-1/2 -translate-y-1/2 hover:bg-red-600">
                                    ×
                                </button>
                            </div>
                        </div>
                        <button @click="$refs.frameInput.click()"
                            class="w-20 h-20 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50">
                            <PlusIcon />
                        </button>
                        <input type="file" ref="frameInput" @change="handleFrameChange" multiple accept="image/*"
                            class="hidden" />
                    </div>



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

                    <div class="flex flex-wrap gap-2 mt-4">
                        <div v-for="(img, index) in photosPreviews" :key="index" class="relative">
                            <img :src="img" class="w-20 h-20 object-cover rounded border" />
                            <button @click="removePhoto(index)"
                                class="absolute top-1 right-1 bg-red-500 text-white rounded-full size-3 flex items-center justify-center text-xs transform translate-x-1/2 -translate-y-1/2 hover:bg-red-600">
                                ×
                            </button>
                        </div>
                        <button @click="$refs.photoInput.click()"
                            class="w-20 h-20 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50">
                            <PlusIcon />
                        </button>
                        <input type="file" ref="photoInput" @change="handlephotoChange" multiple accept="image/*"
                            class="hidden" />
                    </div>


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
                                <input v-model="measurements.lensWidth.value" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none" />
                                <input v-model="measurements.lensWidth.unit" type="hidden" value="mm" />
                                <img src="/icons/frame_measure_3.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Lens Height</label>
                            <div class="relative w-full">
                                <input v-model="measurements.lensHeight.value" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none" />
                                <input v-model="measurements.lensHeight.unit" type="hidden" value="mm" />
                                <img src="/icons/frame_measure_3.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Bridge Width</label>
                            <div class="relative w-full">
                                <input v-model="measurements.bridgeWidth.value" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none" />
                                <input v-model="measurements.bridgeWidth.unit" type="hidden" value="mm" />
                                <img src="/icons/frame_measure_2.png" alt="icon"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4" />
                            </div>
                        </div>

                        <div>
                            <label class="block mb-1 text-base font-medium">Temple Length</label>
                            <div class="relative w-full">
                                <input v-model="measurements.templeLength.value" type="text"
                                    class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none" />
                                <input v-model="measurements.templeLength.unit" type="hidden" value="mm" />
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

                        <GlobalDropdown label="Type" v-model="selectedType" :options="typeOptions" />

                        <GlobalDropdown label="Lens feature " v-model="selectedLensFeature"
                            :options="lensFeatureOptions" />

                        <GlobalDropdown label="Polarized" v-model="selectedPolarized" :options="polarizedOptions" />
                    </div>
                </div>

            </div>

            <template #footer>
                <div class="flex items-center gap-4 ">
                    <base-button label="Add Product" theme="default_black" type="primary" @click="CreateProduct"
                        :loading="isCreatingProduct" />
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







const search = ref('');
const productname = ref('');
const productprice = ref('');
const description = ref('');
const size = ref('');
const material = ref('');
const color = ref('');
const type = ref('');

const measurements = ref({
    lensWidth: { value: '', unit: 'mm' },
    lensHeight: { value: '', unit: 'mm' },
    bridgeWidth: { value: '', unit: 'mm' },
    templeLength: { value: '', unit: 'mm' }
});



const Drawer = ref(null);

const sizes = ['Small', 'Medium', 'Large', 'XL', 'XXL'];
const selectedSizes = ref([]);

const shapeOptions = ['Square', 'Rectangle', 'Circle']
const springHingesOptions = ['Yes', 'No']
const pbOptions = ['Yes', 'No']
const genderOptions = ['Men', 'Women', 'Unisex']
const lensFeatureOptions = ['Square', 'Circle']
const polarizedOptions = ['Yes', 'No']
const typeOptions = ['Full-Rim', 'Half-Rim', 'Rimless']


const selectedShape = ref(null)
const selectedSpringHinges = ref(null)
const selectedPB = ref(null)
const selectedGender = ref(null)
const selectedType = ref(null)
const selectedLensFeature = ref(null)
const selectedPolarized = ref(null)



const isCreatingProduct = ref(false);

//frame  image
const frameInput = ref(null);


const frames = ref([]);

const handleFrameChange = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            frames.value.push({
                file: file,
                preview: e.target.result,
                color: '#FFFFFF'
            });
        };
        reader.readAsDataURL(file);
    });
};

const removeFrame = (index) => {
    frames.value.splice(index, 1);
    if (frames.value.length === 0 && frameInput.value) {
        frameInput.value.value = '';
    }
};

const getFrameColors = () => {
    return frames.value.map(frame => frame.color);
};


// product image 
const photoInput = ref(null);
const selectedPhotos = ref([]);
const photosPreviews = ref([]);
const handlephotoChange = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
        selectedPhotos.value.push(file);
        const reader = new FileReader();
        reader.onload = (e) => {
            photosPreviews.value.push(e.target.result);
        };
        reader.readAsDataURL(file);
    });
};

const removePhoto = (index) => {
    selectedPhotos.value.splice(index, 1);
    photosPreviews.value.splice(index, 1);
    if (selectedPhotos.value.length === 0 && photoInput.value) {
        photoInput.value.value = '';
    }
};

const CreateProduct = async () => {
    const { $toast } = useNuxtApp();
    try {
        isCreatingProduct.value = true;
        const formData = new FormData();

        formData.append('name', productname.value);
        formData.append('price', productprice.value);
        formData.append('description', description.value);
        formData.append('sizes', selectedSizes.value);
        formData.append('measurements', JSON.stringify(measurements.value));
        formData.append('size', size.value);
        formData.append('material', material.value);
        formData.append('shape', selectedShape.value);
        formData.append('springHinges', selectedSpringHinges.value === 'Yes');
        formData.append('progressiveEligible', selectedPB.value === 'Yes');
        formData.append('gender', selectedGender.value);
        formData.append('frameType', selectedType.value);
        formData.append('lensFeature', selectedLensFeature.value);
        formData.append('color', color.value);
        formData.append('polarized', selectedPolarized.value === 'Yes');
        formData.append('frameColor', JSON.stringify(getFrameColors()));
        selectedPhotos.value.forEach((file, index) => {
            formData.append('photos', file);
        });
        frames.value.forEach((frame, index) => {
            formData.append('frame', frame.file);
        });



        const response = await productStore.createProduct(formData);
        console.log(response);

        if (response.status === 201) {
            console.log("Product Created successful:", response);
            $toast.success(response?.data?.message, {
                autoClose: 3000,
            });
            setTimeout(() => {
                Drawer.value.closeSidebar();

            }, 3000);

        } else {
            $toast.error(response?.response?.data?.message || "Product creation failed");
        }
    } catch (error) {
        console.error('Error creating product:', error);
        $toast.error(error?.message || "Error during Product Creation");
    } finally {
        isCreatingProduct.value = false;
    }
};


function resetProductForm() {
    productname.value = '';
    productprice.value = '';
    description.value = '';
    size.value = '';
    material.value = '';
    color.value = '';
    type.value = ''
    selectedSizes.value = [];
    selectedShape.value = null;
    selectedSpringHinges.value = null;
    selectedPB.value = null;
    selectedGender.value = null;
    selectedLensFeature.value = null;
    selectedPolarized.value = null;
    measurements.value = {
        lensWidth: { value: '', unit: 'mm' },
        lensHeight: { value: '', unit: 'mm' },
        bridgeWidth: { value: '', unit: 'mm' },
        templeLength: { value: '', unit: 'mm' }
    };
    photosPreviews.value = [];
    if (photoInput.value) {
        photoInput.value.value = '';
    }


    frames.value = [];
    if (frameInput.value) {
        frameInput.value.value = '';
    }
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
