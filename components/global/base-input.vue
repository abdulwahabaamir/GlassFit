<template>
  <div :class="wrapperClasses">
    <label
      v-if="label"
      :for="id"
      class="text-base font-medium mb-1 block"
      :class="{ 'text-red-600': errorMessage }"
    >
      {{ label }}
    </label>

    <div
      :class="computedInputClasses"
      class="flex items-center gap-2 h-[51px] border px-[20px] bg-white focus-within:ring-1 focus-within:ring-gray-400"
    >
      <slot name="prefix" />

      <input
        :id="id"
        :type="inputType"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="isReadonly"
        :name="name"
        :maxlength="maxLength"
        v-model="value"
        class="w-full outline-none bg-transparent placeholder-[#000000] placeholder:text-base placeholder-font-normal"
        :class="{ 'cursor-not-allowed': disabled }"
        @input="handleInput"
        @keyup.enter="emit('on-enter')"
        @blur="emit('blur')"
        autocomplete="off"
      />

      <slot name="suffix">
        <span
          v-if="type === 'password' && showIcon && !disabled"
          class="cursor-pointer"
          @click="togglePassword"
        >
          <img
            :src="isPasswordVisible ? '/icons/open-eyee.png' : '/icons/closed-eye.png'"
            alt="Toggle"
          />
        </span>
      </slot>
    </div>

    <p v-if="errorMessage" class="text-xs text-red-600 mt-1">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import * as yup from 'yup';
import { useField } from 'vee-validate';

const emit = defineEmits(['update:modelValue', 'on-enter', 'blur', 'input']);

const props = defineProps({
  id: [String, Number],
  name: { type: String, required: true },
  label: String,
  placeholder: String,
  modelValue: [String, Number],
  type: { type: String, default: 'text' },
  rules: { type: String, default: '' },
  classes: { type: String, default: '' }, // input container
  wrapperClasses: { type: String, default: 'w-full' }, // outermost wrapper
  maxLength: Number,
  disabled: Boolean,
  isReadonly: Boolean,
  showIcon: { type: Boolean, default: true },
});

// Password visibility toggle
const isPasswordVisible = ref(false);
const inputType = computed(() =>
  props.type === 'password'
    ? isPasswordVisible.value
      ? 'text'
      : 'password'
    : props.type
);
const togglePassword = () => (isPasswordVisible.value = !isPasswordVisible.value);

// Validation
const buildValidationSchema = (rules) => {
  let schema = yup.string();
  const rulesArray = rules.split('|');

  rulesArray.forEach((rule) => {
    const [ruleName, param] = rule.split(':');
    switch (ruleName.toLowerCase()) {
      case 'required':
        schema = schema.required(`${props.label || props.name} is required`);
        break;
      case 'email':
        schema = schema.email('Enter a valid email');
        break;
      case 'password':
        schema = schema
          .min(12, 'Min 12 characters')
          .matches(/[A-Z]/, 'At least one uppercase')
          .matches(/\d/, 'At least one number')
          .matches(/[!@#$%^&*(),.?":{}|<>]/, 'At least one special character');
        break;
        case "confirm-password":
  schema = schema.test(
    "passwords-match",
    "Passwords do not match",
    function (value) {
      // Get the password parameter from the rule (everything after confirm-password:)
      const [ruleName, password] = props.rules.split(':');
      return value === password;
    }
  );
  break;
      default:
        break;
    }
  });

  return schema;
};

let validator = buildValidationSchema(props.rules);
let { value, errorMessage, setErrors } = useField(props.name, validator, {
  // Pass the current password value as context
  context: {
    password: props.modelValue // This won't work as is, we need to modify further
  }
});

// Classes
const computedInputClasses = computed(() => {
  return `${props.classes} ${
    errorMessage.value ? 'border-red-600 ring-red-600' : 'border-gray-300'
  }`;
});

// Sync with parent
watch(
  () => props.modelValue,
  (val) => {
    value.value = val;
  },
  { immediate: true }
);

const handleInput = (e) => {
  emit('update:modelValue', e.target.value);
  emit('input', e.target.value);
};

onMounted(() => {
  setTimeout(() => setErrors([]), 50);
});
</script>
