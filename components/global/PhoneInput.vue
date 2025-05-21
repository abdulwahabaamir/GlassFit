<template>
  <div class="w-full">
    <vue-tel-input
      :model-value="modelValue"
      mode="international"
      :dropdown-options="dropdownOptions"
      :default-country="defaultCountry"
      :input-options="inputOptions"
      :preferred-countries="preferredCountries"
      :style-classes="inputStyleClasses"
      :valid-characters-only="true"
      :ignored-countries="ignoredCountries"
      :auto-format="true"
      @validate="onValidate"
      @update:model-value="updateValue"
    />
    <div v-if="validation" class="mt-1 text-sm" :class="validation.valid ? 'text-green-600' : 'text-red-600'">
      {{ validation.message }}
    </div>
  </div>
</template>

<script setup>
import { VueTelInput } from 'vue-tel-input';
import 'vue-tel-input/dist/vue-tel-input.css';
import { ref, computed } from 'vue';

const ignoredCountries = ref(['IL']);
const preferredCountries = ['US', 'GB', 'CA', 'AU']; 
const defaultCountry = ref('US');
const required = true;

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue', 'validate']);

const validation = ref(null);

const dropdownOptions = computed(() => ({
  showFlags: true,
  showDialCodeInList: true,
  showDialCodeInSelection: false,
  showSearchBox: true,
  tabindex: 0,
}));

const inputOptions = computed(() => ({
  autofocus: false,
  showDialCode: true,
  maxlength: 25,
  required: required, 
  autocomplete: 'tel',
}));

const inputStyleClasses = computed(() => [
  'w-full  h-[51px] ',
]);

const updateValue = (value) => {
  emit('update:modelValue', value);
};

const onValidate = (result) => {
  validation.value = {
    valid: result.valid,
    message: result.valid ? 'Valid phone number' : result.message || '',
    country: result.country,
  };
  emit('validate', result);
};
</script>