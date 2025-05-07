<template></template>
 <!-- <template>
  <div class="relative pt-[200px] pl-[200px]">
    <BaseButton label="Open Modal" theme="default_black" type="primary" @click="openModal" />
    
    <BaseModal
  :visible="isModalVisible"
  :triggerPosition="triggerPosition"
  :offsetX="-20"
  :offsetY="10"
  title="My Modal"
  width="400px"
  height="200px"
  @close="isModalVisible = false"
>
      <p>This is the content of the modal.</p>
    </BaseModal>

  
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'


const isModalVisible = ref(false)
const triggerPosition = ref({ top: 0, left: 0, height: 0 })

const openModal = async (event) => {
  const buttonRect = event.target.getBoundingClientRect()
  triggerPosition.value = {
    top: buttonRect.top + window.scrollY,
    left: buttonRect.left + window.scrollX,
    height: buttonRect.height
  }

  await nextTick()
  isModalVisible.value = true
}

</script> -->


<!--
<template>




  <div class="h-[1000px]  p-[100px]" autocomplete="off">
    <button @click="showModal = true">Open Modal</button>
  <base-modal
  :visible="show"
    :position="modalPosition"
    @close="show = false"
    title="Action Modal"
    width="300px"
    height="150px"
  >
    <p>This is a simple modal body.</p>
  </base-modal>

    <base-input
  v-model="form.email"
  name="email"
  placeholder="Email Addess" 
  rules="required|email"
  classes="w-[340px]"
/>
<div class="mb-[20px]"></div>
    <base-input
      v-model="form.password"
      type="password"
      name="password"
      placeholder="Password"
      rules="required|password"
      classes="w-[340px]"
    />
    <base-input
  v-model="form.email"
  name="email"
  label="Email"
  placeholder="Enter your email"
  rules="required|email"
  classes="w-[300px]"
>
  <template #prefix>
    <img src="/icons/filter.png" class="w-5 h-5 text-gray-500" alt="Email Icon" />
  </template>
</base-input>

</div>
</template> -->
<!-- <script setup >
const form = ref({
  email: '',
  password: ''
});

const submit = () => {
  console.log(form.value);
};
</script> -->
<!-- <script setup>
import { ref } from 'vue';

const show = ref(false);
const modalPosition = ref({ top: 0, left: 0 });
const triggerButton = ref(null);

const showModal = () => {
  const rect = triggerButton.value.getBoundingClientRect();
  modalPosition.value = {
    top: rect.bottom + window.scrollY, // Add scroll offset
    left: rect.left + window.scrollX,
  };
  show.value = true;
};
</script> -->



<!-- <base-button :loading="loginLoading" theme="default_white" type="primary" @click="handleAdminLogin">
        Shop Now
      </base-button>
      <div class="mb-[10px]"></div>
      <base-button :loading="loginLoading2" theme="ghost" type="primary" @click="handleAdminLogin2">
        View More
      </base-button>
      <div class="mb-[10px]"></div>
      <base-button :loading="loginLoading2" theme="default_black" type="primary" @click="handleAdminLogin2">
        Continue
      </base-button>
      <div class="mb-[10px]"></div>

      <base-button theme="link" type="primary" @click="handleAdminLogin2">
        Continue
      </base-button>
      <div class="mb-[10px]"></div>

      <base-button :loading="loginLoading2" theme="link" type="whiteunderline" @click="handleAdminLogin2" class="w-[700px]">
        Continue
      </base-button>
      <div class="mb-[10px]"></div>

      <base-button :loading="loginLoading2" theme="link" type="blackunderline" @click="handleAdminLogin2" class="w-[700px]">
        Continue
      </base-button>
      <div class="mb-[10px]"></div>

      <base-button :loading="loginLoading2" theme="default_color" type="green" @click="handleAdminLogin2" width="310px">
        Continue
      </base-button>
      <div class="mb-[10px]"></div>

      <base-button :loading="loginLoading2" theme="default_color" type="red" @click="handleAdminLogin2" width="310px">
        Complete Order
      </base-button>
      <div class="mb-[10px]"></div>

      <base-button :loading="loginLoading2" theme="default_color" type="yellow" @click="handleAdminLogin2" width="310px">
        Continue
      </base-button> -->

      <!-- <script setup>
const loginLoading = ref(false);
const loginLoading2 = ref(false);
const handleAdminLogin = async () => {
  loginLoading.value = true;
};
const handleAdminLogin2 = async () => {
  loginLoading2.value = true;
};
</script> -->