<template>
    <button
      :class="[
        buttonClasses,
        { 'cursor-not-allowed opacity-70': disabled || loading },
      ]"
      class="px-[1.25rem] select-none  h-[51px] focus:outline-none focus:ring-0 transition duration-300 ease-in-out hover:scale-95 whitespace-nowrap"
      :type="props.type"
      :disabled="disabled"
      style="outline: none"
      @click="handleClick"
    >
    <div class="flex items-center justify-center gap-2 w-full text-inherit text-base font-medium">
  <slot name="prefix">
        <component v-if="prefix" :is="prefix" class="w-4 h-4" />
      </slot>
  <slot>{{ label }}</slot>
  <buttonLoading v-if="loading" class="text-inherit" :color="'#fff'" />
</div>


    </button>
  </template>
  
  <script setup>
  import buttonLoading from "~/components/icons/Loading.vue";
  import { computed } from "vue";
  const emit = defineEmits(["click"]);
  const props = defineProps({
    theme: {
      type: String,
      default: "default",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: "",
    },
    type: {
      type: String,
      default: "primary",
    },
  
    disabled: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    prefix: {
      type: [String, Object],
      default: "",
    },
    classes: {
      type: String,
    },
  });
  
const handleClick = (event) => {
  if (props.disabled || props.loading) return;
  emit("click", event); // emit the native event
};

  
  const buttonClasses = computed(() => {
    const themes = {
      default_black: {
        primary: "bg-[#000000] text-[#FFFFFF] border-none",
        disable: "bg-[#000000] opacity-70 border-none cursor-not-allowed text-[#FFFFFF]",
      },
      default_white: {
        primary: "bg-[#FFFFFF] text-[#000000] border-none ",
        disable: "bg-[#FFFFFF] opacity-70 border-none cursor-not-allowed text-[#000000] ",
      },
      ghost: {
        primary:  "bg-[#FFFFFF] border-2 border-[#000000] text-[#000000]",
        disable:
          "bg-[#FFFFFF] opacity-70 border-2 border-[#000000] cursor-not-allowed text-[#000000]",
      },
      default_color: {
        green:  "bg-[#08833D]  text-[#FFFFFF]",
        red:  "bg-[#C83430]  text-[#FFFFFF]",
        yellow:  "bg-[#F7BF42]  text-[#FFFFFF]",
        gray: "bg-white/20 backdrop-blur-sm text-black border border-white hover:bg-white/30",
      },
      link: {
  primary: "text-[#000000] ",
  blackunderline: "text-[#000000] border-b-2 border-black",
  whiteunderline: "text-[#FFFFFF] border-b-4 border-transparent hover:border-white",
  disable: "opacity-70 border-none cursor-not-allowed text-[#000000]",
},

    };
  
    return themes[props.theme][props.type] + " " + props.classes;
  });
  </script>
  