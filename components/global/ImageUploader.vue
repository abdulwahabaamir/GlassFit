<template>
  <div class="flex flex-wrap gap-2">
    <div v-for="(img, index) in modelValue" :key="index" class="relative">
      <div class="flex flex-col items-center gap-1">
        <div class="relative size-[80px]">
          <img :src="img.url" class="object-cover w-full h-full rounded border" />
          <div v-if="showColorPicker && img.color" :style="{ backgroundColor: img.color, opacity: 0 }"
            class="absolute inset-0 rounded pointer-events-none"></div>
        </div>

        <color-picker v-if="showColorPicker" v-model:pureColor="modelValue[index].color" format="hex" shape="circle"
          use-type="pure" />
      </div>

      <button @click="removeImage(index)"
        class="absolute top-1 right-1 bg-red-500 text-white rounded-full size-4 flex items-center justify-center text-xs">
        ×
      </button>
    </div>

    <button class="border border-[#E8EBED] size-[80px] flex items-center justify-center" @click="triggerFileInput"
      type="button">
      <PlusIcon />
    </button>

    <input ref="fileInput" type="file" accept="image/*" class="hidden" multiple @change="handleFilesChange" />
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  modelValue: { type: Array, required: true },
  showColorPicker: { type: Boolean, default: true },
});

const emit = defineEmits(["update:modelValue"]);

const fileInput = ref(null);

const triggerFileInput = () => fileInput.value.click();

const handleFilesChange = async (e) => {
  const files = Array.from(e.target.files);
  
  // Process files to get base64 encoded strings
  const newImages = await Promise.all(files.map(async (file) => {
    const base64 = await fileToBase64(file);
    return {
      file, // Keep the original file if needed
      url: URL.createObjectURL(file), // For preview
      base64, // For database storage
      color: props.showColorPicker ? '#FFFFFF' : null
    };
  }));

  emit("update:modelValue", [...props.modelValue, ...newImages]);
  e.target.value = "";
};

// Helper function to convert file to base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};

const removeImage = (index) => {
  const updatedImages = [...props.modelValue];
  URL.revokeObjectURL(updatedImages[index].url);
  updatedImages.splice(index, 1);
  emit("update:modelValue", updatedImages);
};
</script>