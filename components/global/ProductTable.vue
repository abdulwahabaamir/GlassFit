<template>
  <div class="mt-2 overflow-auto">
    <div class="min-w-[800px] md:min-w-full">
      <div v-if="allProductsDetail.length === 0" class="flex justify-center items-center mt-10">
        <LoadingSpinner/>
      </div>
      <table v-else class="w-full">
        <thead class="text-left border-b border-[#EAECF0] text-xs font-medium">
          <tr>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 flex gap-2 items-center min-w-[230px]"
            >
              <span class="flex gap-1 items-center whitespace-nowrap">
                Company Name
                <DownArrowIcon />
              </span>
            </th>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]"
            >
              Product Price
            </th>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]"
            >
              Color
            </th>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]"
            >
              Size
            </th>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[120px]"
            >
              Created At
            </th>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]"
            >
              No. of Sales
            </th>
            <th
              class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[120px]"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody class="text-sm font-normal bg-[#FFFFFF]">
          
          <tr
            v-for="product in allProductsDetail"
            :key="product._id"
            class="border-b"
          >
            <td class="px-3 sm:px-4 md:px-6 py-4 flex items-center gap-3">
              <img
                v-if="product.photos && product.photos[0]"
                :src="product.photos[0].url"
                alt="Product image"
                class="size-7 object-cover"
                loading="lazy"
              />
              <span
                class="font-medium truncate max-w-[120px] md:max-w-[180px]"
                >{{ product.name }}</span
              >
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              ${{ product.price?.toFixed(2) }}
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4">
              <div class="flex gap-2 flex-wrap">
                <template v-if="product.frame">
                  <span
                    v-for="(frame, index) in product.frame.slice(0, 3)"
                    :key="index"
                    class="size-3.5 rounded-full border border-gray-200"
                    :style="{ backgroundColor: frame.color }"
                    :title="frame.color"
                  ></span>
                </template>
                <span v-else class="text-gray-400">N/A</span>
              </div>
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              {{
                Array.isArray(product.sizes)
                  ? product.sizes.join(", ")
                  : product.sizes || "N/A"
              }}
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              {{ formatDate(product.createdAt) }}
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              {{ product.salesCount?.toLocaleString() }}
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              <div class="flex gap-4">
                <button
                  @click="editProduct(product)"
                  class="p-1 hover:text-blue-500"
                  :disabled="loadingStates[product._id]?.editing"
                >
                  <template v-if="loadingStates[product._id]?.editing">
                    <LoadingSpinner class="w-4 h-4" />
                  </template>
                  <template v-else>
                    <Edit_icon />
                  </template>
                </button>
                <button
                  @click="deleteProduct(product)"
                  class="p-1 hover:text-red-500"
                  :disabled="loadingStates[product._id]?.deleting"
                >
                  <template v-if="loadingStates[product._id]?.deleting">
                    <LoadingSpinner class="w-4 h-4" />
                  </template>
                  <template v-else>
                    <DeleteIcon />
                  </template>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useProductsStore } from "~/store/products";
const loadingStates = ref({});

const productStore = useProductsStore();
const allProductsDetail = ref([]);

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const DisplayProducts = async () => {
  try {
    const response = await productStore.getAllProducts();
    if (response.status === 200) {
      allProductsDetail.value = response.data.products;
      console.log("All product detail", allProductsDetail.value);
    } else {
      console.log("Products not found", response);
    }
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};

const editProduct = async (product) => {
  try {
    loadingStates.value = {
      ...loadingStates.value,
      [product._id]: { ...loadingStates.value[product._id], editing: true },
    };

    console.log("Editing product:", product);

    await new Promise((resolve) => setTimeout(resolve, 1000));
  } catch (error) {
    console.error("Error editing product:", error);
  } finally {
    loadingStates.value = {
      ...loadingStates.value,
      [product._id]: { ...loadingStates.value[product._id], editing: false },
    };
  }
};

const deleteProduct = async (product) => {
  const { $toast } = useNuxtApp();
  try {
    loadingStates.value = {
      ...loadingStates.value,
      [product._id]: { ...loadingStates.value[product._id], deleting: true },
    };
    const response = await productStore.deleteProduct(product._id);
    if (response.status === 200) {
      $toast.success(response?.data?.message);
      await DisplayProducts();
    } else {
      $toast.error(response?.response?.data?.message);
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    $toast.error(error || "Error during user registration");
  } finally {
    loadingStates.value = {
      ...loadingStates.value,
      [product._id]: { ...loadingStates.value[product._id], deleting: false },
    };
  }
};

onMounted(() => {
  DisplayProducts();
});
</script>
