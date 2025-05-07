<template>
  <div class="bg-white px-5 mt-4 mx-5 w-[calc(100%-40px)]">
    <div class="flex items-center justify-between h-[70px]">

      <h1 class=" text-lg md:text-2xl font-bold max-[361px]:text-md">Glass Fit</h1>

      <ul class="hidden gap-10 md:gap-4 lg:gap-[50px]  md:flex flex-row  items-center">
        <li v-for="item in navbar_options" :key="item.name" class="cursor-pointer">
          <NuxtLink :to="item.path" class="text-black text-base font-normal hover:text-[#9C71FC]">
            {{ item.name }}
          </NuxtLink>
        </li>
      </ul>

      <div class="flex flex-row gap-0 md:gap-1 lg:gap-4 items-center ">

        <base-button theme="link" type="primary" @click="">
          <img src="/icons/Group.png" class="size-6 max-[361px]:size-5" alt="Icon 1" />
        </base-button>
        <base-button theme="link" type="primary" @click="openModal" ref="triggerBtn">
          <img src="/icons/Group-1.png" class="h-6 w-[18px] max-[361px]:size-5" alt="Icon 2" />
        </base-button>
        <base-button theme="link" type="primary" @click="">
          <img src="/icons/Group-2.png" class="size-6 max-[361px]:size-5" alt="Icon 3" />
        </base-button>


        <button @click="isOpen = !isOpen" class="md:hidden text-black focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="isOpen" class="md:hidden mt-4 flex flex-col gap-4 px-2 pb-4">
      <NuxtLink v-for="item in navbar_options" :key="item.name" :to="item.path"
        class="text-black text-base font-medium hover:text-[#9C71FC]">
        {{ item.name }}
      </NuxtLink>
    </div>

    <BaseModal 
      :visible="isSignupModalOpen" 
      :title="'Signup'" 
      :triggerPosition="triggerPosition" 
      :offsetX="-40" 
      :offsetY="-5"
      @close="isSignupModalOpen = false"
    >
      <base-input v-model="register.name" name="fullname" placeholder="Name" wrapper-classes="w-full" />
      <base-input v-model="register.email" name="email" placeholder="Email address" rules="required|email" wrapper-classes="w-full" />
      <base-input v-model="register.password" type="password" name="password" placeholder="Password" rules="required|password" />
      <base-input v-model="register.confirmpassword" type="password" name="confirmpassword" placeholder="Confirm Password" :rules="`confirm-password:${form.password}`" />
        <base-button theme="default_black" type="primary" @click="" class="w-[83px]">
          Signup
        </base-button>
      <div>
        <span>Already have an account,  </span>
        <a @click="switchToLogin" class="border-b border-black cursor-pointer">
          Login here
        </a>
      </div>
    </BaseModal>

    <!-- Forget Password Modal -->
    <BaseModal 
      :visible="isForgetPasswordModalOpen" 
      :title="'Forgot Password'" 
      :triggerPosition="triggerPosition" 
      :offsetX="-40" 
      :offsetY="-5"
      @close="isForgetPasswordModalOpen = false"
    >
      <base-input v-model="forgetpassword.email" name="email" placeholder="Email address" rules="required|email" wrapper-classes="w-full" />
      <base-button theme="default_black" type="primary" @click="" class="w-[95px]">
        Submit
        </base-button>
    </BaseModal>

    <!-- Login Modal -->
    <BaseModal 
      :visible="isLoginModalOpen" 
      :title="'Login'" 
      :triggerPosition="triggerPosition" 
      :offsetX="-40" 
      :offsetY="-5"
      @close="isLoginModalOpen = false"
    >
      <base-input v-model="login.email" name="email" placeholder="Email address" rules="required|email" wrapper-classes="w-full" />
      <base-input v-model="login.password" type="password" name="password" placeholder="Password" rules="required|password" />
      <div class="flex justify-between">
        <base-button theme="default_black" type="primary" @click="" class="w-[83px]">
          Login
        </base-button>
        <base-button theme="link" type="primary" @click="switchToForgetPassword" class="w-[135px]">
          Forgot password?
        </base-button>
      </div>
      <div>
        <span>Don't have an account, </span>
        <a @click="switchToSignup" class="border-b border-black cursor-pointer">
          Signup here
        </a>
      </div>
    </BaseModal>

  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const register = ref({
  name:'',
  email: '',
  password: '',
  confirmpassword: '',
});
const login = ref({
  email: '',
  password: '',

});
const forgetpassword = ref({
  email: '',
});

const route = useRoute()
const isOpen = ref(false)

const isLoginModalOpen = ref(false)
const isSignupModalOpen = ref(false)
const isForgetPasswordModalOpen = ref(false)
const triggerBtn = ref(null)

const triggerPosition = ref({ top: 0, left: 0, height: 0, width: 0 })

function openModal() {
  const el = triggerBtn.value?.$el || triggerBtn.value 
  const rect = el.getBoundingClientRect()

  if (rect) {
    triggerPosition.value = {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      height: rect.height,
      width: rect.width,
    }
    isLoginModalOpen.value = true
  }
}
function switchToSignup() {
  isLoginModalOpen.value = false
  isSignupModalOpen.value = true
}

function switchToLogin() {
  isSignupModalOpen.value = false
  isLoginModalOpen.value = true
}
function switchToForgetPassword() {
  isSignupModalOpen.value = false
  isLoginModalOpen.value = false
  isForgetPasswordModalOpen.value = true
}

watch(() => route.path, () => {
  isOpen.value = false
})

const navbar_options = ref([
  { name: "ASAP Rocky", path: "/" },
  { name: "Sunglasses", path: "/glasses" },
  { name: "Eyeglasses", path: "/extra" },
  { name: "AI Glasses", path: "/" },
  { name: "Promo", path: "/" }
])
</script>
