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
        <button ref="triggerRef" @click="openModal" class="p-2">
          <img src="/icons/Group-1.png" class="h-5 w-[15px]" alt="Icon" />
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
    <BaseModal :visible="isSignupModalOpen" title="Signup " :position="modalPosition"
      @close="isSignupModalOpen = false">
      <base-input v-model="register.name" name="fullname" placeholder="Name" />
      <base-input v-model="register.email" name="email" placeholder="Email address" rules="required|email" />
      <base-input v-model="register.password" type="password" name="password" placeholder="Password"
        rules="required|password" />
      <base-input v-model="register.confirmpassword" type="password" name="confirmpassword"
        placeholder="Confirm Password" :rules="`confirm-password:${register.password}`" />
      <base-button label=" Signup" theme="default_black" type="primary" @click="registerUser" :loading="isRegistering" class="w-[83px]" />
      <div>
        <span class="font-normal text-sm sm:text-base">Already have an account, </span>
        <a @click="switchToLogin" class="border-b border-black cursor-pointer font-normal text-sm sm:text-base">
          Login here
        </a>
      </div>
    </BaseModal>

    <!-- Forget Password Modal -->
    <BaseModal :visible="isForgetPasswordModalOpen" title="Forget Password" :position="modalPosition"
      @close="isForgetPasswordModalOpen = false">
      <base-input v-model="forgetpassword.email" name="email" placeholder="Email address" rules="required|email" />
      <base-button label="Submit" theme="default_black" type="primary" @click="forgetpassworduser"  :loading="isSendingOTP" class="w-[95px]" />
    </BaseModal>

    <!-- Login Modal -->
    <BaseModal :visible="isLoginModalOpen" title="Login" :position="modalPosition" @close="isLoginModalOpen = false">
      <base-input v-model="login.email" name="email" placeholder="Email address" rules="required|email" />
      <base-input v-model="login.password" type="password" name="password" placeholder="Password"
        rules="required|password" />
      <div class="flex justify-between ">
        <base-button label="Login" theme="default_black" type="primary" @click="loginuser"
          class="w-[65px] sm:w-[83px]" :loading="isLoggingIn" />
        <base-button label="Forgot password?" theme="link" type="primary" @click="switchToForgetPassword"
          class="w-[135px]" />
      </div>
      <div>
        <span class="font-normal text-sm sm:text-base">Don't have an account, </span>
        <a @click="switchToSignup" class="border-b border-black cursor-pointer font-normal text-sm sm:text-base">
          Signup here
        </a>
      </div>
    </BaseModal>

    <!-- User Profile Modal -->
    <BaseModal :visible="isProfileModalOpen" :position="modalPosition" @close="isProfileModalOpen = false">
      <span class="font-semibold text-4xl flex items-center gap-2">James Bennett <img src="/icons/profile_edit.png"
          alt="" class="size-5"></span>
      <span class="font-normal text-base">james.bennett@email.com</span>
      <div class="flex justify-between">
        <base-button label="Logout" theme="default_black" type="primary" @click="logoutuser" :loading="isLoggingOut" class="w-[95px]" />
        <base-button label="Change password" theme="link" type="primary" @click="switchToChangePassword"
          class="w-[140px]" />
      </div>
    </BaseModal>

    <!-- Reset Password Modal -->
    <BaseModal :visible="isChangePasswordModalOpen" title="Set new password" :position="modalPosition"
      @close="isChangePasswordModalOpen = false">
      <base-input v-model="reset.email" name="email" placeholder="Email address" rules="required|email" />
      <base-input v-model="reset.newPassword" type="password" name="newPassword" placeholder="Enter New Password"
        rules="required|password" />
      <base-input v-model="reset.confirmPassword" type="password" name="confirmPassword"
        placeholder="Confirm New Password" :rules="`confirm-password:${reset.newPassword}`" />
      <base-button label="Set New Password" theme="default_black" type="primary" @click="resetpassworduser" :loading="isResettingPassword"
        class="w-[160px]" />
    </BaseModal>

    <!-- Verify Password OTP Modal -->
    <BaseModal :visible="isVerifyOTPPasswordModalOpen" title="Verify Password OTP" :position="modalPosition"
      @close="isVerifyOTPPasswordModalOpen = false">
      <base-input v-model="verifypassword.email" type="email" name="email" placeholder="Enter Email" />
      <base-input v-model="verifypassword.otp" name="confirmpassword" placeholder="Enter Password OTP" />
      <base-button label="Verify Password OTP" theme="default_black" type="primary" :loading="isVerifyingOTP" @click="verifyotppassworduser"
        class="w-[160px]" />
    </BaseModal>


  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, nextTick } from 'vue'
import { useUserAuthStore } from "~/store/user_auth";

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

const verifypassword = ref({
  email: '',
  otp: '',
});

const reset = ref({
  email: '',
  newPassword: '',
  confirmPassword: ''
});

const userAuthStore = useUserAuthStore();

const isRegistering = ref(false);
const isLoggingIn = ref(false);
const isResettingPassword = ref(false);
const isSendingOTP = ref(false);
const isVerifyingOTP = ref(false);
const isLoggingOut = ref(false);

const registerUser = async () => {
  const { $toast } = useNuxtApp();
  try {
     isRegistering.value = true;
    const payload = {
      name: register.value.name,
      email: register.value.email,
      password: register.value.password,
      confirmPassword: register.value.confirmpassword,
    };
    const response = await userAuthStore.registerUser(payload);
    // console.log(payload);
    if (response.status === 201) {
      $toast.success(response?.data?.message)
       register.value = { name: '', email: '', password: '', confirmpassword: '' };
      console.log("User Registration successful:", response);
      switchToLogin();
    } else {
      console.log("User Registration failed:", response);
       $toast.error(response?.response?.data?.message);
    }
  } catch (error) {
    console.error("Error during  user registration:", error);
    $toast.error(error || "Error during user registration");
  } finally {
    isRegistering.value = false;
  }
};

const loginuser = async () => {
  const { $toast } = useNuxtApp();
  try {
    isLoggingIn.value = true;
    const payload = {
      email: login.value.email,
      password: login.value.password,
    };
    const response = await userAuthStore.loginUser(payload);
    
    if (response.status === 200) {
      $toast.success(response?.data?.message)
      console.log("Login successful:", response.data);
      // Clear form fields
      login.value = { email: '', password: '' };
      switchToProfile();
    } else {
      console.log("Login failed:", response.message);
       $toast.error(response?.response?.data?.message);

    }
  } catch (error) {
    console.error("Error during login:", error);
    $toast.error(error || "Error during user login");

  } finally {
    isLoggingIn.value = false;
  }
};

const forgetpassworduser = async () => {
  const { $toast } = useNuxtApp();
  try {
    isSendingOTP.value = true;
    const payload = {
      email: forgetpassword.value.email,
    };
    const response = await userAuthStore.forgetpasswordUser(payload);

    if (response.status === 200) {
      $toast.success(response?.data?.message)
      console.log("Forget Password successfully sent to email:", response.data);
      switchToVerifyOTPPassword();
    } else {
      console.log("Forget Password failed:", response.message);
       $toast.error(response?.response?.data?.message);
    }
  } catch (error) {
    console.error("Error during forget password:", error);
    $toast.error(error || "Error during user forget password");

  } finally {
    isSendingOTP.value = false;
  }
};

const verifyotppassworduser = async () => {
  const { $toast } = useNuxtApp();
  try {
    isVerifyingOTP.value = true;
    const payload = {
      email: verifypassword.value.email,
      otp: verifypassword.value.otp,
    };
    const response = await userAuthStore.verifypasswordUser(payload);

    if (response.status === 200) {
      $toast.success(response?.data?.message)
      console.log("Verify OTP Password successfully:", response.data);
      // Clear form fields
      verifypassword.value = { email: '', otp: '' };
      switchToChangePassword();
    } else {
      console.log("OTP Password failed:", response.message);
       $toast.error(response?.response?.data?.message);
    }
  } catch (error) {
    console.error("Error during OTP password:", error);
    $toast.error(error || "Error during verify otp password");

  } finally {
    isVerifyingOTP.value = false;
  }
};

const resetpassworduser = async () => {
  const { $toast } = useNuxtApp();
  try {
    isResettingPassword.value = true;
    const payload = {
      email: reset.value.email,
      newPassword: reset.value.newPassword,
      confirmPassword: reset.value.confirmPassword,
    };
    const response = await userAuthStore.resetpasswordUser(payload);

    if (response.status === 200) {
      $toast.success(response?.data?.message)

      console.log("Password Change successful:", response.data);
      // Clear form fields
      reset.value = { email: '', newPassword: '', confirmPassword: '' };
      switchToLogin();
    } else {
      console.log("Password Change failed:", response.message);
       $toast.error(response?.response?.data?.message);

    }
  } catch (error) {
    console.error("Error during password change:", error);
    $toast.error(error || "Error during user reset password");

  } finally {
    isResettingPassword.value = false;
  }
};

const logoutuser = async () => {
  const { $toast } = useNuxtApp();
  try {
    isLoggingOut.value = true;
    const response = await userAuthStore.logoutUser();

    if (response.status === 200) {
      $toast.success(response?.data?.message)
      console.log("Logout successful:", response.data);
      switchToLogin();
    } else {
      console.log("Logout failed:", response.message);
       $toast.error(response?.response?.data?.message);

    }
  } catch (error) {
    console.error("Error during logout:", error);
    $toast.error(error || "Error during user logout");

  } finally {
    isLoggingOut.value = false;
  }
};


const isLoginModalOpen = ref(false)
const isSignupModalOpen = ref(false)
const isForgetPasswordModalOpen = ref(false)
const isProfileModalOpen = ref(false)
const isChangePasswordModalOpen = ref(false)
const isVerifyOTPPasswordModalOpen = ref(false)

const triggerRef = ref(null);
const modalPosition = ref(null);

function openModal() {
  const rect = triggerRef.value.getBoundingClientRect();
  modalPosition.value = {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
    height: rect.height,
    width: rect.width,
  };
  
  // Check if access token exists in local storage
  const accessToken = localStorage.getItem("accessToken");
  
  if (accessToken) {
    // User is logged in, show profile modal
    isProfileModalOpen.value = true;
    isLoginModalOpen.value = false;
  } else {
    // User is not logged in, show login modal
    isLoginModalOpen.value = true;
    isProfileModalOpen.value = false;
  }
}

function switchToSignup() {
  isLoginModalOpen.value = false
  isSignupModalOpen.value = true
}

function switchToProfile() {
  isLoginModalOpen.value = false
  isProfileModalOpen.value = true
}


function switchToChangePassword() {
  isProfileModalOpen.value = false
  isForgetPasswordModalOpen.value = false
  isVerifyOTPPasswordModalOpen.value = false
  isChangePasswordModalOpen.value = true
}

function switchToLogin() {
  isSignupModalOpen.value = false
  isProfileModalOpen.value = false
  isChangePasswordModalOpen.value = false
  isLoginModalOpen.value = true
}

function switchToForgetPassword() {
  isLoginModalOpen.value = false
  isForgetPasswordModalOpen.value = true
}

function switchToVerifyOTPPassword() {
  isForgetPasswordModalOpen.value = false
  isVerifyOTPPasswordModalOpen.value = true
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
