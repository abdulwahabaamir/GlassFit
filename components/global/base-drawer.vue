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
        class="fixed top-0 right-0 h-full bg-white shadow-xl z-50 flex flex-col px-8 py-8"
        :style="{ width: width }"
      >
        <div class="flex justify-between items-center shrink-0 mb-6">
          <slot name="header">
            <h2 class="text-3xl font-bold ">{{ title }}</h2>
          </slot>
          <button @click="closeSidebar" ><img src="/icons/back.png" alt="" class="size-6"></button>
        </div>

        <div class="flex-1 overflow-auto px-2">
          <slot />
        </div>

        <div v-if="$slots.footer" class=" shrink-0 mt-6">
          <slot name="footer" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isOpen = ref(false);

const openSidebar = () => {
  isOpen.value = true;
};

const closeSidebar = () => {
  isOpen.value = false;
};

defineExpose({ openSidebar, closeSidebar });

defineProps({
  title: String,
  width: {
    type: String,
    default: "500px"
  }
});
</script>
