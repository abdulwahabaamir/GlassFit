<template>
  <div class="bg-white px-2 sm:px-5 mt-4 mx-5 w-[calc(100%-40px)]">
    <div class="flex items-center justify-between h-[70px]">

      <!-- <h1 class="text-2xl font-bold max-[361px]:text-md"></h1> -->
      <NuxtLink to="/" class="text-2xl sm:text-3xl md:text-xl font-bold max-[361px]:text-md">Glass Fit</NuxtLink>

      <ul class="hidden gap-10 md:gap-4 lg:gap-[50px]  md:flex flex-row  items-center">
        <li v-for="item in navbar_options" :key="item.name" class="cursor-pointer">
          <NuxtLink :to="item.path" class="text-black text-base font-normal hover:text-[#9C71FC]">
            {{ item.name }}
          </NuxtLink>
        </li>
      </ul>

      <div class="flex flex-row gap-6 sm:gap-12 md:gap-6 lg:gap-12 items-center ">
        <button @click="">
          <img src="/icons/Group.png" class="size-5 sm:size-6 " alt="Icon 1" />
        </button>
        <button ref="triggerRef" @click="showModal" class="">
          <img src="/icons/Group-1.png" class="h-5 sm:h-6 w-[15px] sm:w-[18px] " alt="Icon 2" />
        </button>
        <button @click="">
          <img src="/icons/Group-2.png" class="size-5 sm:size-6" alt="Icon 3" />
        </button>


        <button @click="isOpen = !isOpen" class="md:hidden text-black focus:outline-none ">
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

    <!-- signup modal -->
    <BaseModal :visible="isSignupModalOpen" title="Signup " :trigger-position="triggerPosition"
      @close="isSignupModalOpen = false">
      <base-input v-model="register.name" name="fullname" placeholder="Name"  />
      <base-input v-model="register.email" name="email" placeholder="Email address" rules="required|email" />
      <base-input v-model="register.password" type="password" name="password" placeholder="Password" rules="required|password" />
      <base-input v-model="register.confirmpassword" type="password" name="confirmpassword"
        placeholder="Confirm Password" :rules="`confirm-password:${register.password}`" />
      <base-button label=" Signup" theme="default_black" type="primary" @click="switchToLogin" class="w-[83px]" />  
      <div>
        <span class="font-normal text-sm sm:text-base">Already have an account, </span>
        <a @click="switchToLogin" class="border-b border-black cursor-pointer font-normal text-sm sm:text-base">
          Login here
        </a>
      </div>
    </BaseModal>

    <!-- Forget Password Modal -->
    <BaseModal :visible="isForgetPasswordModalOpen" title="Forget Password" :trigger-position="triggerPosition"
      @close="isForgetPasswordModalOpen = false">
      <base-input v-model="forgetpassword.email" name="email" placeholder="Email address" rules="required|email" />
      <base-button label="Submit" theme="default_black" type="primary" @click="switchToChangePassword" class="w-[95px]" />
    </BaseModal>

    <!-- Login Modal -->
    <BaseModal :visible="isLoginModalOpen" title="Login" :trigger-position="triggerPosition"
      @close="isLoginModalOpen = false">
      <base-input v-model="login.email" name="email" placeholder="Email address" rules="required|email" />
      <base-input v-model="login.password" type="password" name="password" placeholder="Password"
        rules="required|password" />
      <div class="flex justify-between ">
        <base-button label="Login" theme="default_black" type="primary" @click="switchToProfile" class="w-[65px] sm:w-[83px]" />
        <base-button label="Forgot password?" theme="link" type="primary" @click="switchToForgetPassword" class="w-[135px]" />
      </div>
      <div>
        <span class="font-normal text-sm sm:text-base">Don't have an account, </span>
        <a @click="switchToSignup" class="border-b border-black cursor-pointer font-normal text-sm sm:text-base">
          Signup here
        </a>
      </div>
    </BaseModal>

    <!-- User Profile Modal -->
    <BaseModal :visible="isProfileModalOpen"  :trigger-position="triggerPosition"
      @close="isProfileModalOpen = false">
      <span class="font-semibold text-4xl flex items-center gap-2">James Bennett <img src="/icons/profile_edit.png" alt="" class="size-5"></span>
      <span class="font-normal text-base">james.bennett@email.com</span>
      <div class="flex justify-between">
        <base-button label="Logout" theme="default_black" type="primary" @click="switchToLogin" class="w-[95px]" />
        <base-button label="Change password" theme="link" type="primary" @click="switchToChangePassword" class="w-[140px]" />
      </div>
    </BaseModal>

     <!-- Change Password Modal -->
    <BaseModal :visible="isChangePasswordModalOpen" title="Set new password" :trigger-position="triggerPosition"
      @close="isChangePasswordModalOpen = false">
      <base-input v-model="change.password" type="password" name="password" placeholder="Password" rules="required|password" />
      <base-input v-model="change.confirmpassword" type="password" name="confirmpassword"
        placeholder="Confirm Password" :rules="`confirm-password:${register.password}`" />
      <base-button label="Set New Password" theme="default_black" type="primary" @click="switchToLogin" class="w-[160px]" />
    </BaseModal>




  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, nextTick } from 'vue'

const isLoginModalOpen = ref(false)
const isSignupModalOpen = ref(false)
const isForgetPasswordModalOpen = ref(false)
const isProfileModalOpen = ref(false)
const isChangePasswordModalOpen = ref(false)

const triggerRef = ref(null)
const triggerPosition = ref({ top: 0, left: 0, height: 0, width: 0 })

function showModal() {
  nextTick(() => {
    const rect = triggerRef.value.getBoundingClientRect()
    triggerPosition.value = {
      top: rect.top,
      left: rect.left,
      height: rect.height,
      width: rect.width,
    }
    isLoginModalOpen.value = true
  })
}

const change = ref({
  password: '',
  confirmpassword: ''
});

const register = ref({
  name: '',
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

function switchToSignup() {
  nextTick(() => {
    const rect = triggerRef.value.getBoundingClientRect()
    triggerPosition.value = {
      top: rect.top,
      left: rect.left,
      height: rect.height,
      width: rect.width,
    }
    isLoginModalOpen.value = false
    isSignupModalOpen.value = true
  })
}
function switchToProfile() {
  nextTick(() => {
    const rect = triggerRef.value.getBoundingClientRect()
    triggerPosition.value = {
      top: rect.top,
      left: rect.left,
      height: rect.height,
      width: rect.width,
    }
    isLoginModalOpen.value = false
    isProfileModalOpen.value = true
  })
}

function switchToChangePassword() {
  nextTick(() => {
    const rect = triggerRef.value.getBoundingClientRect()
    triggerPosition.value = {
      top: rect.top,
      left: rect.left,
      height: rect.height,
      width: rect.width,
    }
    isProfileModalOpen.value = false
    isForgetPasswordModalOpen.value = false
    isChangePasswordModalOpen.value = true
  })
}


function switchToLogin() {
  nextTick(() => {
    const rect = triggerRef.value.getBoundingClientRect()
    triggerPosition.value = {
      top: rect.top,
      left: rect.left,
      height: rect.height,
      width: rect.width,
    }
    isSignupModalOpen.value = false
    isProfileModalOpen.value = false
    isChangePasswordModalOpen.value = false
    isLoginModalOpen.value = true
  })
}

function switchToForgetPassword() {
  nextTick(() => {
    const rect = triggerRef.value.getBoundingClientRect()
    triggerPosition.value = {
      top: rect.top,
      left: rect.left,
      height: rect.height,
      width: rect.width,
    }
    isLoginModalOpen.value = false
    isForgetPasswordModalOpen.value = true
  })
}


const route = useRoute()
const isOpen = ref(false)




watch(() => route.path, () => {
  isOpen.value = false
})

const navbar_options = ref([
  { name: "ASAP Rocky", path: "/" },
  { name: "Sunglasses", path: "/glasses" },
  { name: "Eyeglasses", path: "/" },
  { name: "AI Glasses", path: "/" },
  { name: "Promo", path: "/login" }
])
</script>
