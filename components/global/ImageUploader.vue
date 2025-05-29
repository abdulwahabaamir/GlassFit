<template>
  <div class="flex flex-wrap gap-2">
    <!-- Image Previews -->
    <div v-for="(img, index) in previews" :key="index" class="relative">
      <img :src="img" class="w-20 h-20 object-cover rounded border" />
      <button
        @click="removeImage(index)"
        class="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs transform translate-x-1/2 -translate-y-1/2"
      >
        ×
      </button>
    </div>

    <!-- Upload Button -->
    <button
      @click="$refs.fileInput.click()"
      class="w-20 h-20 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
    </button>

    <!-- Hidden File Input -->
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="hidden"
      multiple
      @change="handleFileChange"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const previews = ref([]);
const files = ref([]);

const handleFileChange = (e) => {
  const newFiles = Array.from(e.target.files);
  
  // Add new files to existing files array
  files.value = [...files.value, ...newFiles];
  
  // Create previews for new files
  newFiles.forEach(file => {
    const preview = URL.createObjectURL(file);
    previews.value.push(preview);
  });

  // Clear the input value to allow selecting the same file again
  e.target.value = '';
};

const removeImage = (index) => {
  // Revoke the object URL to free memory
  URL.revokeObjectURL(previews.value[index]);
  
  // Remove from both arrays
  previews.value.splice(index, 1);
  files.value.splice(index, 1);
};

// Method to get all files (useful for parent component)
const getFiles = () => {
  return files.value;
};

// Method to clear all files
const clearFiles = () => {
  previews.value.forEach(preview => URL.revokeObjectURL(preview));
  previews.value = [];
  files.value = [];
};

// Expose methods and data to parent component
defineExpose({ 
  files: files.value, // This exposes the reactive array
  getFiles,
  clearFiles
});
</script>