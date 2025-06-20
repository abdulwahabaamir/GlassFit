<template>
  <div class="bg-white pt-[90px] pb-[50px]">
    <div
      class="w-full h-[40px] flex flex-row bg-[#F5F5F5] items-center justify-center"
    >
      <span class="font-semibold text-xs sm:text-base"
        >50% off Lens Upgrades (Code: Lense50)</span
      >
    </div>
    <div v-if="isLoading" class="mt-10 flex justify-center">
      <LoadingSpinner size="w-10 h-10" />
    </div>
    <div
      v-else
      class="px-8 sm:px-10 md:px-8 lg:px-20 flex flex flex-col md:flex-row mt-10 gap-6 md:gap-2 lg:gap-6"
    >
      <div class="md:w-[50%]">
        <!-- Frame Image -->
        <div
          class="bg-[#F5F5F5] h-[150px] md:h-[250px] flex items-center justify-center"
        >
          <img
            v-if="activeFrameImage"
            Add
            commentMore
            actions
            :src="activeFrameImage"
            alt="Main glasses image"
            class="max-h-full max-w-full object-contain"
          />
        </div>

        <!-- Products-Images -->
        <div class="grid grid-cols-2 gap-1 mt-[5px]">
          <div
            v-for="(img, idx) in productImages"
            :key="idx"
            class="bg-[#F5F5F5] h-[100px] flex items-center justify-center"
          >
            <img
              :src="img.url"
              alt="Product image"
              class="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        <div class="flex flex-row justify-center mt-2 mb-6 md:mb-12">
          <base-button
            label="View More"
            theme="link"
            type="blackunderline"
            @click=""
            class="w-[80px]"
          />
        </div>

        <div class="mt-6 w-full overflow-x-auto hidden md:block">
          <div class="flex flex-wrap justify-between items-start gap-4">
            <span class="text-xl sm:text-2xl font-semibold"
              >Frame measurements</span
            >

            <div class="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
              <span class="text-sm sm:text-base font-normal"
                >Not sure what's your size?</span
              >
              <button
                @click=""
                type="button"
                class="text-sm sm:text-base font-normal"
              >
                Find My Size
              </button>
            </div>
          </div>

          <div class="overflow-x-auto mt-4">
            <table
              class="w-full table-fixed border-collapse text-xs sm:text-base"
            >
              <thead>
                <tr>
                  <th
                    v-for="(measurement, index) in measurements"
                    :key="index"
                    class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal"
                  >
                    {{ measurement.name }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    v-for="(measurement, index) in measurements"
                    :key="index"
                    class="border-2 border-[#E8EBED] py-4 text-center"
                  >
                    <img
                      :src="measurement.image"
                      alt=""
                      class="w-[60px] h-[26px] mx-auto"
                    />
                    <div
                      class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base font-normal"
                    >
                      {{ measurement.value }} {{ measurement.unit }}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="mt-10 w-full hidden md:block">
          <span class="text-lg sm:text-2xl font-semibold">Frame specs</span>

          <table class="w-full border-collapse table-auto mt-2">
            <tbody>
              <tr
                v-for="(row, index) in frameSpecs"
                :key="index"
                class="border-b border-[#E8EBED]"
              >
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.key1 }}
                </td>
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.value1 }}
                </td>
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.key2 }}
                </td>
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.value2 }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- first div end -->
      </div>
<!-- space
space
space
space
space
space
space
space
space
space
space
space
space
space -->



      <!-- second div start -->
      <div class="md:w-[50%] md:ml-8 flex flex-col gap-2">
        <span class="text-lg sm:text-2xl lg:text-4xl font-semibold"
          >{{productDetail?.name}}</span
        >
        <StarRating :modelValue="rating" />
        <div class="flex flex-row items-center gap-4">
          <span class="font-semibold text-2xl">${{ productDetail?.price }}</span>
          <div
            class="bg-[#EAB02F] flex flex-row w-[107px] h-[24px] rounded-sm justify-center items-center gap-2"
          >
            <TickIcon color="white" />
            <span class="text-xs font-normal text-[#FFFFFF]">Price Match</span>
          </div>
        </div>

        <!-- Frame Color Selector -->
        <span class="text-lg sm:text-2xl font-semibold mt-6 mb-2"
          >Choose frame color</span
        >
        <div class="grid grid-cols-2 gap-2 mb-4">
          <div
            v-for="(frame, index) in frameImages"
            :key="frame._id"
            @click="selectFrameImage(index)"
            class="cursor-pointer h-[82px] bg-[#F2F2F2] flex justify-center items-center"
            :class="{
              'border border-[#000000]': activeFrameImage === frame.url,
            }"
          >
            <img
              :src="frame.url"
              alt="Frame preview"
              class="h-[80px] w-[50%] object-contain"
            />
          </div>
        </div>

        <div class="flex flex-row gap-10 items-center my-6">
          <span class="text-base font-medium"><b>Size:</b> Extra Large</span>
          <base-button
            theme="link"
            type="blackunderline"
            @click=""
            class="w-[106px]"
          >
            Find Your Size
          </base-button>
        </div>
        <div class="flex items-start gap-4 mb-4">
          <label class="relative inline-block size-[24px] mt-1.5">
            <input
              v-model="rememberMePrescriptionValues"
              type="checkbox"
              class="peer appearance-none w-full h-full border border-[#E4E4E7] cursor-pointer checked:bg-white"
            />
            <svg
              class="absolute top-0 left-0 w-full h-full hidden peer-checked:block pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="black"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </label>
          <h1 class="flex flex-row text-justify w-[95%]">
            By clicking this box, I confirm that the prescription values entered
            above are taken from a unexpired written prescription issued to me,
            signed by a licensed optometrist or ophthalmologist.
          </h1>
        </div>
        <base-button
          label="Add to Cart"
          theme="default_black"
          type="primary"
          @click="goToReviewScreen"
        />
        <base-button
          label="Select Lenses"
          theme="ghost"
          type="primary"
          @click="scrollToLenses"
        />

        <div class="mt-10">
          <span class="text-lg sm:text-2xl font-semibold"
            >Choose your vision need</span
          >

          <div
            v-for="(vision, index) in visionOptions"
            :key="index"
            @click="selectVision(index)"
            selectedVision
            class="flex h-[90px] md:h-[110px] lg:h-[90px] items-center px-4 gap-6 mt-4 border cursor-pointer"
            :class="{
              'border-[#000000] ': selectedVision === index,
              'border-[#D9D9D9]': selectedVision !== index,
            }"
          >
            <div class="flex flex-col">
              <span class="text-sm sm:text-xl font-semibold">{{
                vision.type
              }}</span>
              <span class="text-xs sm:text-base font-normal text-justify">{{
                vision.description
              }}</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-2 mt-8">
          <span class="text-lg sm:text-2xl font-semibold"
            >Enter your prescription</span
          >
          <span
            class="text-sm sm:text-base font-normal text-[#818A8F] text-justify mb-2"
            >Add you prescription values, we’ll show you the perfect lens for
            your vision needs.</span
          >

          <div class="flex items-center gap-1 sm:gap-2">
            <span class="text-base sm:text-lg font-semibold"
              >How to read your prescription</span
            ><I_Icon />
          </div>
          <div class="flex items-center gap-2">
            <label class="relative inline-block size-[24px]">
              <input
                v-model="rememberMePrescriptionBothEye"
                type="checkbox"
                class="peer appearance-none w-full h-full border border-[#E4E4E7] cursor-pointer checked:bg-white"
              />
              <svg
                class="absolute top-0 left-0 w-full h-full hidden peer-checked:block pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="black"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </label>
            <span class="text-sm sm:text-base font-normal"
              >Same prescription for both eyes</span
            >
          </div>
        </div>

        <div class="my-4">
          <table class="min-w-full">
            <thead>
              <tr class="">
                <th class="border-2 border-[#E8EBED] w-1/4"></th>
                <th
                  class="border-t-2 border-l-2 border-[#E8EBED] bg-[#F1F3F4] p-1 sm:p-2 text-left text-xs sm:text-base font-normal w-1/4"
                >
                  Sphere (SPH)
                </th>
                <th
                  class="border-t-2 border-[#E8EBED] bg-[#F1F3F4] p-1 sm:p-2 text-left text-xs sm:text-base font-normal w-1/4"
                >
                  Cylinder (CYL)
                </th>
                <th
                  class="border-t-2 border-r-2 border-[#E8EBED] bg-[#F1F3F4] p-1 sm:p-2 text-left text-xs sm:text-base font-normal w-1/4"
                >
                  Axis
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  class="border-2 border-[#E8EBED] p-1 sm:p-2 font-semibold text-xs sm:text-base"
                >
                  OD (Right eye)
                </td>

                <!-- SPH Dropdown Right -->
                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                  <div class="relative">
                    <button
                      @click.stop="toggleDropdown('sphRight')"
                      class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal"
                    >
                      {{ selected.sphRight || "0.00" }}
                      <Dropdown2_Icon />
                    </button>
                    <div
                      v-if="activeDropdown === 'sphRight'"
                      class="absolute left-0 mt-1 w-full bg-white shadow-lg z-10"
                    >
                      <button
                        v-for="option in sphOptions"
                        :key="option"
                        @click.stop="selectOption('sphRight', option)"
                        class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100"
                      >
                        {{ option }}
                      </button>
                    </div>
                  </div>
                </td>

                <!-- CYL Dropdown Right -->
                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                  <div class="relative">
                    <button
                      @click.stop="toggleDropdown('cylRight')"
                      class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal"
                    >
                      {{ selected.cylRight || "0.00" }}
                      <Dropdown2_Icon />
                    </button>
                    <div
                      v-if="activeDropdown === 'cylRight'"
                      class="absolute left-0 mt-1 w-full bg-white shadow-lg z-10"
                    >
                      <button
                        v-for="option in cylOptions"
                        :key="option"
                        @click.stop="selectOption('cylRight', option)"
                        class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100"
                      >
                        {{ option }}
                      </button>
                    </div>
                  </div>
                </td>

                <td
                  class="border-2 border-[#E8EBED] p-1 sm:p-2 text-xs sm:text-base"
                >
                  <input
                    type="text"
                    v-model="selected.axisRight"
                    class="w-full bg-transparent focus:outline-none"
                  />
                </td>
              </tr>

              <tr>
                <td
                  class="border-2 border-[#E8EBED] p-1 sm:p-2 font-semibold text-xs sm:text-base"
                >
                  OS (Left eye)
                </td>

                <!-- SPH Dropdown Left -->
                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                  <div class="relative">
                    <button
                      @click.stop="toggleDropdown('sphLeft')"
                      class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal"
                    >
                      {{ selected.sphLeft || "0.00" }}
                      <Dropdown2_Icon />
                    </button>
                    <div
                      v-if="activeDropdown === 'sphLeft'"
                      class="absolute left-0 mt-1 w-full bg-white shadow-lg z-10"
                    >
                      <button
                        v-for="option in sphOptions"
                        :key="option"
                        @click.stop="selectOption('sphLeft', option)"
                        class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100"
                      >
                        {{ option }}
                      </button>
                    </div>
                  </div>
                </td>

                <!-- CYL Dropdown Left -->
                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                  <div class="relative">
                    <button
                      @click.stop="toggleDropdown('cylLeft')"
                      class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal"
                    >
                      {{ selected.cylLeft || "0.00" }}
                      <Dropdown2_Icon />
                    </button>
                    <div
                      v-if="activeDropdown === 'cylLeft'"
                      class="absolute left-0 mt-1 w-full bg-white shadow-lg z-10"
                    >
                      <button
                        v-for="option in cylOptions"
                        :key="option"
                        @click.stop="selectOption('cylLeft', option)"
                        class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100"
                      >
                        {{ option }}
                      </button>
                    </div>
                  </div>
                </td>

                <td
                  class="border-2 border-[#E8EBED] p-1 sm:p-2 text-xs sm:text-base"
                >
                  <input
                    type="text"
                    v-model="selected.axisLeft"
                    class="w-full bg-transparent focus:outline-none"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-xs sm:text-lg font-semibold"
            >How to measure your pupillary distance?</span
          ><I_Icon />
        </div>

        <div class="w-full max-w-md border border-[#E8EBED] rounded relative">
          <div class="grid grid-cols-2 items-center px-2 sm:px-4 py-3">
            <div class="font-semibold text-xs sm:text-base">
              PD (Pupillary distance)
            </div>
            <!-- Dropdown trigger + menu -->
            <div
              class="relative flex justify-between items-center border-l border-[#E8EBED] pl-4 cursor-pointer"
              @click="toggleDropdown_2('pd_2')"
            >
              <span class="text-xs sm:text-base font-normal">{{
                selected_2.pd_2 || "63"
              }}</span>
              <Dropdown2_Icon />

              <!-- Dropdown menu -->
              <div
                v-if="activeDropdown_2 === 'pd_2'"
                class="absolute left-0 top-full mt-2 w-28 bg-white shadow-md border border-gray-200 z-10"
              >
                <button
                  v-for="option in pdOptions_2"
                  :key="option"
                  @click.stop="selectOption_2('pd_2', option)"
                  class="block w-full text-left px-2 sm:px-4 py-1 sm:py-2 hover:bg-gray-100"
                >
                  {{ option }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 mt-2 mb-8">
          <label class="relative inline-block size-[24px]">
            <input
              v-model="rememberMe2PD"
              type="checkbox"
              class="peer appearance-none w-full h-full border border-[#E4E4E7] cursor-pointer checked:bg-white"
            />
            <svg
              class="absolute top-0 left-0 w-full h-full hidden peer-checked:block pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="black"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </label>
          <span class="text-base font-normal">I have 2 PD numbers</span>
        </div>

        <div class="w-full overflow-x-auto md:hidden">
          <div class="flex flex-wrap justify-between items-start gap-4">
            <span class="text-lg sm:text-2xl font-semibold"
              >Frame measurements</span
            >

            <div class="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
              <span class="text-sm sm:text-base font-normal"
                >Not sure what's your size?</span
              >
              <button
                @click=""
                type="button"
                class="text-sm sm:text-base font-normal"
              >
                Find My Size
              </button>
            </div>
          </div>

          <div class="overflow-x-auto mt-4">
            <table
              class="w-full table-fixed border-collapse text-xs sm:text-base"
            >
              <thead>
                <tr>
                  <th
                    v-for="(measurement, index) in measurements"
                    :key="index"
                    class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal"
                  >
                    {{ measurement.name }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    v-for="(measurement, index) in measurements"
                    :key="index"
                    class="border-2 border-[#E8EBED] py-4 text-center"
                  >
                    <img
                      :src="measurement.image"
                      alt=""
                      class="w-[60px] h-[26px] mx-auto"
                    />
                    <div
                      class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base font-normal"
                    >
                      {{ measurement.value }} {{ measurement.unit }}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="my-10 w-full md:hidden">
          <span class="text-lg sm:text-2xl font-semibold">Frame specs</span>

          <table class="w-full border-collapse table-auto mt-2">
            <tbody>
              <tr
                v-for="(row, index) in frameSpecs"
                :key="index"
                class="border-b border-[#E8EBED]"
              >
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.key1 }}
                </td>
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.value1 }}
                </td>
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.key2 }}
                </td>
                <td
                  class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base"
                >
                  {{ row.value2 }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div ref="lensSection" class="flex flex-col gap-4">
          <span class="text-lg sm:text-2xl font-semibold"
            >Choose your lens color</span
          >
          <div class="flex gap-2 sm:gap-4 md:gap-2 lg:gap-4 xl:gap-6">
            <div
              v-for="(lens, index) in lensOptions"
              :key="index"
              @click="selectLens(index)"
              class="w-auto h-auto p-2 sm:p-4 lg:p-6 flex flex-col items-center justify-center gap-2 cursor-pointer border"
              :class="{
                ' border-[#000000] ': selectedLens === index,
                ' border-[#D9D9D9]': selectedLens !== index,
              }"
            >
              <img
                :src="lens.image"
                :alt="lens.color"
                class="size-[45px] sm:size-[75px]"
              />
              <span class="text-sm sm:text-xl font-semibold">{{
                lens.color
              }}</span>
              <span class="text-xs sm:text-base font-normal">{{
                lens.type
              }}</span>
            </div>
          </div>
        </div>

        <!-- main second div end-->
      </div>
    </div>
  </div>
</template>
<script setup>
import { useProductsStore } from "~/store/products";
const productStore = useProductsStore();
const route = useRoute();
const router = useRouter();
const productId = route.params.id;
const rating = ref(4.8);
const rememberMePrescriptionValues = ref(false);
const isLoading = ref(false);

const setAllProductSelections = () => {
  const { $toast } = useNuxtApp();

  try {
    // Validate required fields with specific messages
    if (!activeFrame.value) {
      $toast.error('Please select a frame');
      return false;
    }
    if (!selectedLensValue.value) {
      $toast.error('Please select lenses');
      return false;
    }
    if (!selectedVisionValue.value) {
      $toast.error('Please select vision type');
      return false;
    }

    // Set all selections
    productStore.$patch({
      selectedProductId: productId,
      selectedProductName: productDetail.value?.name,
      selectedProductPrice: productDetail.value?.price,
      selectedMaterial: productDetail.value?.material,
      selectedShape: productDetail.value?.shape,
      selectedFrame: activeFrame.value,
      selectedLens: selectedLensValue.value,
      selectedVision: selectedVisionValue.value,
      selectedEyePrescription: {
        rightEye: {
          sph: selected.sphRight,
          cyl: selected.cylRight,
          axis: selected.axisRight
        },
        leftEye: {
          sph: selected.sphLeft,
          cyl: selected.cylLeft,
          axis: selected.axisLeft
        }
      },
      selectedPupillaryDistance: selected_2.pd_2,
      selectedMeasurements: productDetail.value?.measurements || null
    });

    return true;
  } catch (error) {
    console.error('Failed to set selections:', error);
    $toast.error(error.message || 'Failed to save selections');
    return false;
  }
};

const goToReviewScreen = () => {
  const { $toast } = useNuxtApp();
  
  // Check if access token exists in localStorage
  const accessToken = localStorage.getItem('accessToken');
  
  if (!accessToken) {
    $toast.warning('Please login first to proceed to review', {
      autoClose: 3000,
    });
    return; // Exit the function if no token
  }
  
  // Proceed with product selections check if token exists
  if (setAllProductSelections()) {
    router.push({ name: 'review' });
  }
};



onMounted(() => {
  getProductDetail();
});

// get product detail function
const productDetail = ref(null);

const getProductDetail = async (product) => {
  const id = productId;
  isLoading.value = true;
  try {
    const response = await productStore.getProduct(id);
    if (response.status === 200) {
      productDetail.value = response.data.product;
      console .log("Product detail fetched:", productDetail.value);

      frameImages.value = productDetail.value.frame || [];
      productImages.value = productDetail.value.photos || [];

      if (frameImages.value.length > 0) {
        activeFrame.value = frameImages.value[0];
        activeFrameImage.value = frameImages.value[0].url;
      }
    }
  } catch (error) {
    console.error("Error fetching product detail :", error);
  } finally {
    isLoading.value = false;
  }
};

// Product and Frame Images

const activeFrameImage = ref(null);
const activeFrame = ref(null);
const productImages = ref([]);
const frameImages = ref([]);

const selectFrameImage = (frameIndex) => {
  if (frameImages.value[frameIndex]) {
    activeFrame.value = frameImages.value[frameIndex]
    activeFrameImage.value = frameImages.value[frameIndex].url;
  }
};

// frame measurements
const measurements = computed(() => {
  if (!productDetail.value?.measurements) return [];

  const { measurements } = productDetail.value;

  return [
    {
      name: "Lens Width",
      value: measurements.lensWidth?.value,
      unit: measurements.lensWidth?.unit,
      image: "/icons/frame_measure_4.png",
    },
    {
      name: "Lens Height",
      value: measurements.lensHeight?.value,
      unit: measurements.lensHeight?.unit,
      image: "/icons/frame_measure_3.png",
    },
    {
      name: "Bridge Width",
      value: measurements.bridgeWidth?.value,
      unit: measurements.bridgeWidth?.unit,
      image: "/icons/frame_measure_2.png",
    },
    {
      name: "Temple Length",
      value: measurements.templeLength?.value,
      unit: measurements.templeLength?.unit,
      image: "/icons/frame_measure_1.png",
    },
  ];
});

// frame specs

const frameSpecs = computed(() => {
  if (!productDetail.value) return [];

  const product = productDetail.value;

  return [
    {
      key1: "Size",
      value1: product.size,
      key2: "Color",
      value2: product.color,
    },
    {
      key1: "Material",
      value1: product.material,
      key2: "Gender",
      value2: product.gender,
    },
    {
      key1: "Shape",
      value1: product.shape,
      key2: "Type",
      value2: product.frameType,
    },
    {
      key1: "Spring Hinges",
      value1: product.springHinges ? "Yes" : "No",
      key2: "Lens Feature",
      value2: product.lensFeature,
    },
    {
      key1: "Progressive/Bifocal eligible",
      value1: product.progressiveEligible ? "Yes" : "No",
      key2: "Polarized",
      value2: product.polarized ? "Yes" : "No",
    },
  ];
});

// vision need option array
const visionOptions = ref([
  {
    type: "Single Vision",
    description: "Corrects near, intermediate or far-sightedness.",
  },
  {
    type: "Progressive Vision",
    description:
      "Corrects near, intermediate and distant fields of vision in one lens, so you don't have to switch glasses.",
  },
]);

const selectedVision = ref(null);
const selectedVisionValue = ref(null);

const selectVision = (index) => {
  selectedVision.value = index;
  selectedVisionValue.value = visionOptions.value[index].type;
  console.log("Selected vision:", visionOptions.value[index]);
  console.log("Selected vision Type:", selectedVisionValue.value);
};

//eye prescription  dropdowns
const rememberMePrescriptionBothEye = ref(false);
const activeDropdown = ref(null);

const selected = reactive({
  sphRight: '0.00', cylRight: '0.00', axisRight: null,
  sphLeft: '0.00', cylLeft: '0.00', axisLeft: null
});

const sphOptions = ["+2.00", "+1.00", "0.00", "-1.00", "-2.00"];
const cylOptions = ["+2.00", "+1.00", "0.00", "-1.00", "-2.00"];

function toggleDropdown(field) {
  activeDropdown.value = activeDropdown.value === field ? null : field;
}

function selectOption(field, value) {
  selected[field] = value;
  activeDropdown.value = null;
  logSelectedValues();
}

function logSelectedValues() {
  console.log("Selected Values:", {
    rightEye: {
      sph: selected.sphRight || "0.00",
      cyl: selected.cylRight || "0.00",
      axis: selected.axisRight || "Not set",
    },
    leftEye: {
      sph: selected.sphLeft || "0.00",
      cyl: selected.cylLeft || "0.00",
      axis: selected.axisLeft || "Not set",
    },
  });
}

// pupillary distance  dropdown
const rememberMe2PD = ref(false);

const activeDropdown_2 = ref(null);

const selected_2 = reactive({ pd_2: '63' });

const pdOptions_2 = ["60", "61", "62", "63", "64", "65"];

function toggleDropdown_2(field) {
  activeDropdown_2.value = activeDropdown_2.value === field ? null : field;
}

function selectOption_2(field, value) {
  selected_2[field] = value;
  activeDropdown_2.value = null;
}

// lens color option also scroll to lens div on click of selected lenses button
const lensSection = ref(null);

const scrollToLenses = () => {
  lensSection.value?.scrollIntoView({ behavior: "smooth" });
};

const lensOptions = ref([
  {
    image: "/icons/lens_3.png",
    color: "Grey",
    type: "Transitions®",
  },
  {
    image: "/icons/lens_1.png",
    color: "Brown",
    type: "Transitions®",
  },
  {
    image: "/icons/lens_2.png",
    color: "Normal",
    type: "Transitions®",
  },
]);

const selectedLens = ref(null);
const selectedLensValue = ref(null);

const selectLens = (index) => {
  selectedLens.value = index;
  selectedLensValue.value = lensOptions.value[index].color;
  console.log("Selected lens:", lensOptions.value[index]);
  console.log("Selected lens Color:", selectedLensValue.value);
};
</script>
