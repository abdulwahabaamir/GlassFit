<template>
  <div class="mt-2 overflow-auto">
    <div class="min-w-[800px] md:min-w-full">
      <div v-if="isLoading" class="flex justify-center items-center mt-10">
        <LoadingSpinner size="w-10 h-10"/>
      </div>
      <table v-else-if="products.length > 0" class="w-full">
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
          <tr v-for="product in products" :key="product._id" class="border-b">
            <!-- photo and name  -->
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
            <!-- price -->
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              ${{ product.price?.toFixed(2) }}
            </td>

            <!-- frame color -->

            <td class="px-3 sm:px-4 md:px-6 py-4">
              <div class="flex gap-2 flex-wrap">
                <template v-if="product.frame?.length">
                  <span
                    v-for="(frame, index) in product.frame.slice(0, 3)"
                    :key="index"
                    class="size-3.5 rounded-full border border-gray-200"
                    :style="{ backgroundColor: frame.color }"
                    :title="frame.color"
                  ></span>
                  <span
                    v-if="product.frame.length > 3"
                    class="text-xs text-gray-500"
                  >
                    +{{ product.frame.length - 3 }}
                  </span>
                </template>

                <span v-else class="text-gray-400">N/A</span>
              </div>
            </td>

            <!-- sizes -->
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              <span v-if="Array.isArray(product.sizes) && product.sizes.length">
                {{ product.sizes.join(", ") }}
              </span>
              <span v-else-if="product.sizes && !Array.isArray(product.sizes)">
                {{ product.sizes }}
              </span>
              <span v-else class="text-gray-400">N/A</span>
            </td>
            <!-- date and time -->
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              {{ formatDate(product.createdAt) }}
            </td>
            <!-- sales count  -->
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              {{ product.salesCount?.toLocaleString() }}
            </td>

            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              <div class="flex gap-4">

                <!-- edit button -->
                <button
                  @click="editProduct(product)"
                  class="p-1 "
                  :disabled="loadingStates[product._id]?.editing"
                >
                  <template v-if="loadingStates[product._id]?.editing">
                    <LoadingSpinner  />
                  </template>
                  <template v-else>
                    <Edit_icon />
                  </template>
                </button>

                <!-- delete button  -->
                <button
                  @click="deleteProduct(product)"
                  class="p-1 "
                  :disabled="loadingStates[product._id]?.deleting"
                >
                  <LoadingSpinner
                    v-if="loadingStates[product._id]?.deleting"
                    
                  />
                  <DeleteIcon v-else />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else class="flex justify-center items-center mt-10">
        No products found
      </div>
    </div>
    
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { formatDate } from "~/utils/dateUtils";
import { useProductsStore } from "~/store/products";
const emit = defineEmits(['edit-product']);

const productStore = useProductsStore();
const { products, isLoading } = storeToRefs(productStore);
const loadingStates = ref({});


const editProduct = async (product) => {
  const id= product._id
  console.log("Editing product ID:", id);
  try {
    loadingStates.value = {
      ...loadingStates.value,
      [product._id]: { ...loadingStates.value[product._id], editing: true },
    };

     const response = await productStore.getProduct(id);
    if (response.status === 200) {
      console.log(response.data.product);
       emit('edit-product', response.data.product);
     
    } else {
      console.log(response);
    }
    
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
  const productId = product._id;

  loadingStates.value[productId] = { ...loadingStates.value[productId], deleting: true };

  try {
    const response = await productStore.deleteProduct(productId);
    if (response.status === 200) {
      $toast.success(response?.data?.message || "Product deleted successfully");
      await productStore.getAllProducts(); 
    } else {
      $toast.error(response?.response?.data?.message || "Deletion failed");
    }
  } catch (error) {
    $toast.error(error?.message || "Error during deletion");
  } finally {
    loadingStates.value[productId] = { ...loadingStates.value[productId], deleting: false };
  }
};

onMounted(() => {
  productStore.getAllProducts();
});
</script>
