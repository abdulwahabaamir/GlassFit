<template>
  <div class="mt-2 overflow-auto">
    <div class="min-w-[800px] md:min-w-full"> 
      <table class="w-full">
        <thead class="text-left border-b border-[#EAECF0] text-xs font-medium">
          <tr>
            <th class="px-3 sm:px-4 md:px-6 py-3 flex gap-2 items-center min-w-[230px] ">
              <img src="/icons/Checkbox.png" alt="Select all" class="size-5 cursor-pointer">
              <span class="flex gap-1 items-center whitespace-nowrap">
                Company Name 
                <img src="/icons/arrow-down.png" alt="" class="size-4">
              </span>
            </th>
            <th class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]">Product Price</th>
            <th class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]">Color</th>
            <th class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]">Size</th>
            <th class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[120px]">Created At</th>
            <th class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[100px]">No. of Sales</th>
            <th class="px-3 sm:px-4 md:px-6 py-3 whitespace-nowrap min-w-[120px]">Actions</th>
          </tr>
        </thead>
        <tbody class="text-sm font-normal bg-[#FFFFFF]">
          <tr v-for="product in products" :key="product.id" class="border-b ">
            <td class="px-3 sm:px-4 md:px-6 py-4 flex items-center gap-3  ">
              <!-- <input type="checkbox" class="size-5"> -->
               <label class="relative inline-block size-[19px]">
                        <input v-model="product.checked" type="checkbox"
                            class="peer appearance-none w-full h-full border border-[#E4E4E7] rounded-md cursor-pointer checked:bg-white" />
                        <svg class="absolute top-0 left-0 w-full h-full hidden peer-checked:block pointer-events-none"
                            viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"
                            stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </label>
              <img :src="product.icon" alt="" class="size-7">
              <span class="font-medium truncate max-w-[120px] md:max-w-[180px]">{{ product.name }}</span>
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">${{ product.price.toFixed(2) }}</td>
            <td class="px-3 sm:px-4 md:px-6 py-4">
              <div class="flex gap-2 flex-wrap">
                <span v-for="(color, i) in product.colors" :key="i"
                  class="size-3.5 rounded-full border"
                  :style="{ backgroundColor: color }"></span>
              </div>
            </td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">{{ product.sizes.join(', ') }}</td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">{{ product.createdAt }}</td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">{{ product.sales.toLocaleString() }}</td>
            <td class="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
              <div class="flex gap-4">
                <button @click="$emit('edit', product)" class="p-1 ">
                  <img src="/icons/edit-2.png" alt="Edit" class="size-4">
                </button>
                <button @click="$emit('delete', product)" class="p-1 ">
                  <img src="/icons/trash-2.png" alt="Delete" class="size-4">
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
defineProps({
  products: {
    type: Array,
    required: true,
  },
});



defineEmits(['edit', 'delete']);
</script>