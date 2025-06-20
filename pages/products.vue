<template>
  <div class="bg-[#FAFAFA] w-screen h-screen">
    <div
      class="w-full h-[61px] bg-[#FFFFFF] flex items-center justify-between px-6 sm:px-10"
    >
      <span class="text-lg font-bold">Glass Fit</span>
      <div class="flex items-center gap-2 sm:gap-4">
        <button class="flex items-center gap-2 sm:gap-4" @click="LogoutAdmin">
          <LogoutIcon />
          <span class="text-sm font-normal">Logout</span>
        </button>
        <PersonImage />
      </div>
    </div>

    <div class="px-3 sm:px-10 mt-6 flex flex-col gap-6 sm:gap-4 w-full">
      <div class="flex items-center justify-between">
        <span class="text-xl sm:text-3xl font-bold">Products</span>
        <base-button label="Add Product" theme="default_black" type="primary" @click="onAddProductClick">
          <template #icon>
            <PlusIcon color="white" />
          </template>
        </base-button>
      </div>

      <div class="w-full flex gap-2">
        <base-input v-model="search" name="search" wrapper-classes="w-[90%]">
          <template #prefix>
            <SearchIcon color="#667085" />
            <span class="font-normal text-base text-[#667085]">Search</span>
          </template>
        </base-input>
        <base-button label="Filters" theme="default_white" type="primary" @click="" class="w-auto">
          <template #icon>
            <Filter2_Icon />
          </template>
        </base-button>
      </div>

      <ProductTable 
        ref="productTable" 
        @edit-product="handleEditProduct"
      />
    </div>

    <BaseDrawer ref="Drawer" :title="isEditing ? 'Edit Product' : 'Add New Product'" width="">
      <div class="flex flex-col gap-3">
        <base-input
          v-model="productname"
          name="productname"
          label="Product Name"
          rules="required"
        />
        <base-input
          v-model="productprice"
          name="productprice"
          type="number"
          label="Product Price"
          rules="required"
        />
        <div>
          <span class="text-base font-medium">Frame Color</span>
          <div class="flex flex-wrap gap-2 mt-4">
            <div v-for="(frame, index) in frames" :key="index" class="relative">
              <div class="flex flex-col items-center gap-2">
                <img
                  :src="frame.preview"
                  class="w-20 h-20 object-cover rounded border"
                />
                <div class="flex items-center gap-1">
                  <input
                    type="color"
                    v-model="frame.color"
                    class="size-[21px] cursor-pointer rounded-full appearance-none bg-transparent border-2 p-0 overflow-hidden [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-none [&::-webkit-color-swatch-wrapper]:p-0"
                  />
                </div>
                <button
                  @click="removeFrame(index)"
                  class="absolute top-1 right-1 bg-red-500 text-white rounded-full size-3 flex items-center justify-center text-xs transform translate-x-1/2 -translate-y-1/2 hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            </div>
            <button
              @click="$refs.frameInput.click()"
              class="w-20 h-20 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
            >
              <PlusIcon />
            </button>
            <input
              type="file"
              ref="frameInput"
              @change="handleFrameChange"
              multiple
              accept="image/*"
              class="hidden"
            />
          </div>
        </div>

        <span class="text-base font-medium">Product Size</span>
        <div class="flex flex-wrap gap-2 items-center">
          <button
            v-for="size in sizes"
            :key="size"
            @click="toggleSize(size)"
            :class="[
              'rounded-[30px] w-auto h-[28px] px-4 border font-medium text-sm',
              selectedSizes.includes(size)
                ? 'bg-[#E5E5E5] text-black'
                : 'bg-white text-black',
            ]"
          >
            {{ size }}
          </button>
        </div>

        <div>
          <span class="text-base font-medium">Upload Photo</span>

          <div class="flex flex-wrap gap-2 mt-4">
            <div
              v-for="(img, index) in photosPreviews"
              :key="index"
              class="relative"
            >
              <img :src="img" class="w-20 h-20 object-cover rounded border" />
              <button
                @click="removePhoto(index)"
                class="absolute top-1 right-1 bg-red-500 text-white rounded-full size-3 flex items-center justify-center text-xs transform translate-x-1/2 -translate-y-1/2 hover:bg-red-600"
              >
                ×
              </button>
            </div>
            <button
              @click="$refs.photoInput.click()"
              class="w-20 h-20 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
            >
              <PlusIcon />
            </button>
            <input
              type="file"
              ref="photoInput"
              @change="handlephotoChange"
              multiple
              accept="image/*"
              class="hidden"
            />
          </div>
        </div>

        <div>
          <span class="text-base font-medium">Description</span>
          <textarea
            v-model="description"
            class="border px-[20px] py-[10px] focus:ring-1 focus:ring-gray-400 w-full h-[200px] text-start resize-none outline-none"
          ></textarea>
        </div>

        <div>
          <h2 class="text-xl sm:text-2xl font-semibold mb-4">
            Frame measurements
          </h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block mb-1 text-base font-medium">Lens Width</label>
              <div class="relative w-full">
                <input
                  v-model="measurements.lensWidth.value"
                  type="text"
                  class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none"
                />
                <input
                  v-model="measurements.lensWidth.unit"
                  type="hidden"
                  value="mm"
                />
                <img
                  src="/icons/frame_measure_3.png"
                  alt="icon"
                  class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4"
                />
              </div>
            </div>

            <div>
              <label class="block mb-1 text-base font-medium"
                >Lens Height</label
              >
              <div class="relative w-full">
                <input
                  v-model="measurements.lensHeight.value"
                  type="text"
                  class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none"
                />
                <input
                  v-model="measurements.lensHeight.unit"
                  type="hidden"
                  value="mm"
                />
                <img
                  src="/icons/frame_measure_3.png"
                  alt="icon"
                  class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4"
                />
              </div>
            </div>

            <div>
              <label class="block mb-1 text-base font-medium"
                >Bridge Width</label
              >
              <div class="relative w-full">
                <input
                  v-model="measurements.bridgeWidth.value"
                  type="text"
                  class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none"
                />
                <input
                  v-model="measurements.bridgeWidth.unit"
                  type="hidden"
                  value="mm"
                />
                <img
                  src="/icons/frame_measure_2.png"
                  alt="icon"
                  class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4"
                />
              </div>
            </div>

            <div>
              <label class="block mb-1 text-base font-medium"
                >Temple Length</label
              >
              <div class="relative w-full">
                <input
                  v-model="measurements.templeLength.value"
                  type="text"
                  class="border px-5 py-2.5 pr-10 focus:ring-1 focus:ring-gray-400 w-full outline-none"
                />
                <input
                  v-model="measurements.templeLength.unit"
                  type="hidden"
                  value="mm"
                />
                <img
                  src="/icons/frame_measure_1.png"
                  alt="icon"
                  class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-4"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 class="text-xl sm:text-2xl font-semibold mb-4">Frame specs</h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block mb-1 text-base font-medium">Size</label>
              <input
                type="text"
                v-model="size"
                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none"
              />
            </div>

            <div>
              <label class="block mb-1 text-base font-medium">Material</label>
              <input
                type="text"
                v-model="material"
                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none"
              />
            </div>
            <GlobalDropdown
              label="Shape"
              v-model="selectedShape"
              :options="shapeOptions"
            />

            <GlobalDropdown
              label="Spring Hinges"
              v-model="selectedSpringHinges"
              :options="springHingesOptions"
            />

            <GlobalDropdown
              label="Progressive/Bifocal eligible"
              v-model="selectedPB"
              :options="pbOptions"
            />
            <div>
              <label class="block mb-1 text-base font-medium">Color</label>
              <input
                type="text"
                v-model="color"
                class="border px-5 py-2.5 focus:ring-1 focus:ring-gray-400 w-full outline-none"
              />
            </div>

            <GlobalDropdown
              label="Gender"
              v-model="selectedGender"
              :options="genderOptions"
            />

            <GlobalDropdown
              label="Type"
              v-model="selectedType"
              :options="typeOptions"
            />

            <GlobalDropdown
              label="Lens feature "
              v-model="selectedLensFeature"
              :options="lensFeatureOptions"
            />

            <GlobalDropdown
              label="Polarized"
              v-model="selectedPolarized"
              :options="polarizedOptions"
            />
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center gap-4">
          <base-button
            :label="isEditing ? 'Update Product' : 'Add Product'"
            theme="default_black"
            type="primary"
            @click="CreateProduct"
            :loading="isCreatingProduct"
          />
          <base-button
            label="Cancel"
            theme="ghost"
            type="primary"
            @click="Drawer.closeSidebar()"
          />
        </div>
      </template>
    </BaseDrawer>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAdminAuthStore } from "~/store/admin_auth";
import { useProductsStore } from "~/store/products";
const adminAuthStore = useAdminAuthStore();
const productStore = useProductsStore();
import { useRouter } from "vue-router";
const router = useRouter();
const isLoggingOut = ref(false);

definePageMeta({
  layout: "empty",
});



const adminProfile = ref(null);

onMounted(async () => {
  const profile = await adminAuthStore.getAdminProfile();
  adminProfile.value = profile;
  console.log("Admin Profile:", adminProfile.value);
});


function switchToLogin() {
  router.push("/login");
}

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

const search = ref("");
const productname = ref("");
const productprice = ref("");
const description = ref("");
const size = ref("");
const material = ref("");
const color = ref("");
const type = ref("");

const measurements = ref({
  lensWidth: { value: "", unit: "mm" },
  lensHeight: { value: "", unit: "mm" },
  bridgeWidth: { value: "", unit: "mm" },
  templeLength: { value: "", unit: "mm" },
});

const Drawer = ref(null);
const productTable = ref(null); 

const sizes = ["Small", "Medium", "Large", "XL", "XXL"];
const selectedSizes = ref([]);

const shapeOptions = ["Square", "Rectangle", "Circle"];
const springHingesOptions = ["Yes", "No"];
const pbOptions = ["Yes", "No"];
const genderOptions = ["Men", "Women", "Unisex"];
const lensFeatureOptions = ["Square", "Circle"];
const polarizedOptions = ["Yes", "No"];
const typeOptions = ["Full-Rim", "Half-Rim", "Rimless"];

const selectedShape = ref(null);
const selectedSpringHinges = ref(null);
const selectedPB = ref(null);
const selectedGender = ref(null);
const selectedType = ref(null);
const selectedLensFeature = ref(null);
const selectedPolarized = ref(null);

const isCreatingProduct = ref(false);
const isEditing = ref(false);
const currentProductId = ref("");

// Frame image
const frameInput = ref(null);
const frames = ref([]);

// Product image
const photoInput = ref(null);
const selectedPhotos = ref([]);
const photosPreviews = ref([]);

const handleFrameChange = (event) => {
  const files = Array.from(event.target.files);
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      frames.value.push({
        file: file,
        preview: e.target.result,
        color: "#FFFFFF",
      });
    };
    reader.readAsDataURL(file);
  });
};

const removeFrame = (index) => {
  frames.value.splice(index, 1);
  if (frames.value.length === 0 && frameInput.value) {
    frameInput.value.value = "";
  }
};

const getFrameColors = () => {
  return frames.value.map((frame) => frame.color);
};

const handlephotoChange = (event) => {
  const files = Array.from(event.target.files);
  files.forEach((file) => {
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
    photoInput.value.value = "";
  }
};

const resetForm = () => {
  productname.value = "";
  productprice.value = "";
  description.value = "";
  size.value = "";
  material.value = "";
  color.value = "";
  selectedSizes.value = [];
  measurements.value = {
    lensWidth: { value: "", unit: "mm" },
    lensHeight: { value: "", unit: "mm" },
    bridgeWidth: { value: "", unit: "mm" },
    templeLength: { value: "", unit: "mm" },
  };
  selectedShape.value = null;
  selectedSpringHinges.value = null;
  selectedPB.value = null;
  selectedGender.value = null;
  selectedType.value = null;
  selectedLensFeature.value = null;
  selectedPolarized.value = null;
  frames.value = [];
  selectedPhotos.value = [];
  photosPreviews.value = [];
  isEditing.value = false;
  currentProductId.value = "";
};

const onAddProductClick = () => {
  resetForm();
  Drawer.value.openSidebar();
};

const handleEditProduct = (product) => {
  productname.value = product.name;
  productprice.value = product.price;
  description.value = product.description || "";
  size.value = product.size || "";
  material.value = product.material || "";
  color.value = product.color || "";
  
  selectedSizes.value = Array.isArray(product.sizes) 
    ? product.sizes 
    : product.sizes ? [product.sizes] : [];
  
  if (product.measurements) {
    measurements.value = {
      lensWidth: product.measurements.lensWidth || { value: "", unit: "mm" },
      lensHeight: product.measurements.lensHeight || { value: "", unit: "mm" },
      bridgeWidth: product.measurements.bridgeWidth || { value: "", unit: "mm" },
      templeLength: product.measurements.templeLength || { value: "", unit: "mm" },
    };
  }
  
  selectedShape.value = product.shape || null;
  selectedSpringHinges.value = product.springHinges ? "Yes" : "No";
  selectedPB.value = product.progressiveEligible ? "Yes" : "No";
  selectedGender.value = product.gender || null;
  selectedType.value = product.frameType || null;
  selectedLensFeature.value = product.lensFeature || null;
  selectedPolarized.value = product.polarized ? "Yes" : "No";
  
  frames.value = product.frame?.map(frame => ({
    color: frame.color,
    preview: frame.url, 
    file: null 
  })) || [];
  
  photosPreviews.value = product.photos?.map(photo => photo.url) || [];
  selectedPhotos.value = [];
  
  isEditing.value = true;
  currentProductId.value = product._id;
  
  Drawer.value.openSidebar();
};

const CreateProduct = async () => {  
  if (isEditing.value) {
    await updateProduct();
  } else {
    await addNewProduct();
  }
};

const addNewProduct = async () => {
  const { $toast } = useNuxtApp();

  try {
    isCreatingProduct.value = true;
    const formData = new FormData();

    formData.append("name", productname.value);
    formData.append("price", productprice.value);
    formData.append("description", description.value);
    formData.append("sizes", selectedSizes.value);
    formData.append("measurements", JSON.stringify(measurements.value));
    formData.append("size", size.value);
    formData.append("material", material.value);
    formData.append("shape", selectedShape.value);
    formData.append("springHinges", selectedSpringHinges.value === "Yes");
    formData.append("progressiveEligible", selectedPB.value === "Yes");
    formData.append("gender", selectedGender.value);
    formData.append("frameType", selectedType.value);
    formData.append("lensFeature", selectedLensFeature.value);
    formData.append("color", color.value);
    formData.append("polarized", selectedPolarized.value === "Yes");
    formData.append("frameColor", JSON.stringify(getFrameColors()));
    
    selectedPhotos.value.forEach((file) => {
      formData.append("photos", file);
    });
    
    frames.value.forEach((frame) => {
      if (frame.file) {
        formData.append("frame", frame.file);
      }
    });

    const response = await productStore.createProduct(formData);

    if (response.status === 201) {
      await productStore.getAllProducts();
      $toast.success(response?.data?.message, {
        autoClose: 3000,
      });
      Drawer.value.closeSidebar();
      resetForm();
    } else {
      $toast.error(
        response?.response?.data?.message || "Product creation failed"
      );
    }
  } catch (error) {
    console.error("Error creating product:", error);
    $toast.error(error?.message || "Error during Product Creation");
  } finally {
    isCreatingProduct.value = false;
  }
};

const updateProduct = async () => {
  const { $toast } = useNuxtApp();
  try {
    if (!currentProductId.value) {
      throw new Error("No product ID found for update");
    }

    isCreatingProduct.value = true;
    const formData = new FormData();

    formData.append("name", productname.value);
    formData.append("price", productprice.value);
    formData.append("description", description.value);
    formData.append("sizes", selectedSizes.value);
    formData.append("measurements", JSON.stringify(measurements.value));
    formData.append("size", size.value);
    formData.append("material", material.value);
    formData.append("shape", selectedShape.value);
    formData.append("springHinges", selectedSpringHinges.value === "Yes");
    formData.append("progressiveEligible", selectedPB.value === "Yes");
    formData.append("gender", selectedGender.value);
    formData.append("frameType", selectedType.value);
    formData.append("lensFeature", selectedLensFeature.value);
    formData.append("color", color.value);
    formData.append("polarized", selectedPolarized.value === "Yes");
    formData.append("frameColor", JSON.stringify(getFrameColors()));
    
    selectedPhotos.value.forEach((file) => {
      formData.append("photos", file);
    });
    
    frames.value.forEach((frame) => {
      if (frame.file) {
        formData.append("frame", frame.file);
      }
    });

    const response = await productStore.updateProduct(currentProductId.value, formData);

    if (response.status === 200) {
      await productStore.getAllProducts();
      $toast.success(response?.data?.message || "Product updated successfully", {
        autoClose: 3000,
      });
      Drawer.value.closeSidebar();
      resetForm();
    } else {
      $toast.error(
        response?.response?.data?.message || "Product update failed"
      );
    }
  } catch (error) {
    console.error("Error updating product:", error);
    $toast.error(error?.message || "Error during Product Update");
  } finally {
    isCreatingProduct.value = false;
  }
};


function toggleSize(size) {
  const index = selectedSizes.value.indexOf(size);
  if (index === -1) {
    selectedSizes.value.push(size);
  } else {
    selectedSizes.value.splice(index, 1);
  }
}
</script>
