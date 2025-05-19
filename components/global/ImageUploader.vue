<template>
  <div>
    <div class="flex flex-wrap gap-2 mb-3">
      <div v-for="(img, index) in modelValue" :key="index" class="relative">
        <div class="flex flex-col items-center gap-1">
          <div class="relative size-[80px]">
            <img :src="img.url" class="object-cover w-full h-full rounded border" />
            <div
              v-if="showColorPicker && img.color"
              :style="{ backgroundColor: img.color, opacity: 0.4 }"
              class="absolute inset-0 rounded pointer-events-none"
            ></div>
          </div>

          <color-picker
            v-if="showColorPicker"
            v-model:pureColor="modelValue[index].color"
            format="hex"
            shape="circle"
            use-type="pure"
          />
        </div>

        <button
          @click="removeImage(index)"
          class="absolute top-1 right-1 bg-red-500 text-white rounded-full size-4 flex items-center justify-center text-xs"
        >
          ×
        </button>
      </div>
    </div>

    <button
      class="border border-[#E8EBED] size-[80px] flex items-center justify-center"
      @click="triggerFileInput"
      type="button"
    >
      <img src="/icons/blackplus.png" alt="Add Image" class="size-3" />
    </button>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="hidden"
      multiple
      @change="handleFilesChange"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  modelValue: { type: Array, required: true },
  label: { type: String, default: "" },
  showColorPicker: { type: Boolean, default: true },
});

const emit = defineEmits(["update:modelValue"]);

const fileInput = ref(null);

const triggerFileInput = () => fileInput.value.click();

const handleFilesChange = (e) => {
  const files = Array.from(e.target.files);
  const newImages = files.map((file) => ({
    file,
    url: URL.createObjectURL(file),
    color: props.showColorPicker ? '#FFFFFF' : null // Default in hex
  }));
  
  emit("update:modelValue", [...props.modelValue, ...newImages]);
  e.target.value = "";
};

const removeImage = (index) => {
  const updatedImages = [...props.modelValue];
  URL.revokeObjectURL(updatedImages[index].url);
  updatedImages.splice(index, 1);
  emit("update:modelValue", updatedImages);
};
</script>