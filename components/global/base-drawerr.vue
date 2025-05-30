<template>
  <div>
    <div 
      v-if="isOpen" 
      class="fixed inset-0 bg-black opacity-30 z-40"
      @click="closeSidebar">
    </div>

    <transition name="slide">
      <div 
        v-if="isOpen" 
        class="fixed top-0 right-0 h-full bg-white shadow-xl z-50 flex flex-col px-5 py-8 w-full sm:w-auto max-w-[500px]"
      >
        <div class="flex justify-between items-center shrink-0 mb-6">
          <slot name="header">
            <h2 class="text-3xl font-bold ">{{ title }}</h2>
          </slot>
          <button @click="closeSidebar"><CrossIcon/></button>
        </div>

        <div class="flex-1 overflow-auto pr-2">
          <slot name="basic-info">
            <!-- Basic Information Section -->
            <div class="flex flex-col gap-3 mb-6">
              <slot name="basic-info-content">
                <!-- Default content if no slot is provided -->
                <base-input v-model="productname" name="productname" label="Product Name" rules="required" />
                <base-input v-model="productprice" name="productprice" type="number" label="Product Price" rules="required" />
              </slot>
            </div>
          </slot>

          <slot name="frame-color">
            <!-- Frame Color Section -->
            <div class="mb-6">
              <slot name="frame-color-content">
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
                  <input type="file" ref="frameInput" @change="handleFrameChange" multiple accept="image/*" class="hidden" />
                </div>
              </slot>
            </div>
          </slot>

          <slot name="product-size">
            <!-- Product Size Section -->
            <div class="mb-6">
              <slot name="product-size-content">
                <span class="text-base font-medium">Product Size</span>
                <div class="flex flex-wrap gap-2 items-center">
                  <button v-for="size in sizes" :key="size" @click="toggleSize(size)" :class="[
                      'rounded-[30px] w-auto h-[28px] px-4 border font-medium text-sm',
                      selectedSizes.includes(size) ? 'bg-[#E5E5E5] text-black' : 'bg-white text-black'
                  ]">
                    {{ size }}
                  </button>
                </div>
              </slot>
            </div>
          </slot>

          <slot name="upload-photo">
            <!-- Upload Photo Section -->
            <div class="mb-6">
              <slot name="upload-photo-content">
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
                  <input type="file" ref="photoInput" @change="handlephotoChange" multiple accept="image/*" class="hidden" />
                </div>
              </slot>
            </div>
          </slot>

          <slot name="description">
            <!-- Description Section -->
            <div class="mb-6">
              <slot name="description-content">
                <span class="text-base font-medium">Description</span>
                <textarea v-model="description"
                  class="border px-[20px] py-[10px] focus:ring-1 focus:ring-gray-400 w-full h-[200px] text-start resize-none outline-none"></textarea>
              </slot>
            </div>
          </slot>

          <slot name="frame-measurements">
            <!-- Frame Measurements Section -->
            <div class="mb-6">
              <slot name="frame-measurements-content">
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
              </slot>
            </div>
          </slot>

          <slot name="frame-specs">
            <!-- Frame Specs Section -->
            <div class="mb-6">
              <slot name="frame-specs-content">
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
              </slot>
            </div>
          </slot>

          <!-- Default slot for any content not in named slots -->
          <slot />
        </div>

        <div v-if="$slots.footer" class="shrink-0 mt-8">
          <slot name="footer" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isOpen = ref(false);

// Form data
const productname = ref('');
const productprice = ref('');
const description = ref('');
const size = ref('');
const material = ref('');
const color = ref('');
const selectedShape = ref('');
const selectedSpringHinges = ref('');
const selectedPB = ref('');
const selectedGender = ref('');
const selectedType = ref('');
const selectedLensFeature = ref('');
const selectedPolarized = ref('');

const frames = ref([]);
const photosPreviews = ref([]);
const sizes = ref(['XS', 'S', 'M', 'L', 'XL']);
const selectedSizes = ref([]);

const measurements = ref({
  lensWidth: { value: '', unit: 'mm' },
  lensHeight: { value: '', unit: 'mm' },
  bridgeWidth: { value: '', unit: 'mm' },
  templeLength: { value: '', unit: 'mm' }
});

// Dropdown options
const shapeOptions = ref([]);
const springHingesOptions = ref([]);
const pbOptions = ref([]);
const genderOptions = ref([]);
const typeOptions = ref([]);
const lensFeatureOptions = ref([]);
const polarizedOptions = ref([]);

// Methods
const openSidebar = () => {
  isOpen.value = true;
};

const closeSidebar = () => {
  isOpen.value = false;
};

const toggleSize = (size) => {
  const index = selectedSizes.value.indexOf(size);
  if (index === -1) {
    selectedSizes.value.push(size);
  } else {
    selectedSizes.value.splice(index, 1);
  }
};

const removeFrame = (index) => {
  frames.value.splice(index, 1);
};

const removePhoto = (index) => {
  photosPreviews.value.splice(index, 1);
};

const handleFrameChange = (event) => {
  // Handle frame image upload
};

const handlephotoChange = (event) => {
  // Handle photo upload
};

defineExpose({ openSidebar, closeSidebar });

defineProps({
  title: String,
});
</script>