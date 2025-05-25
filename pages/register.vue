<template>
  <div class="bg-[#FAFAFA] flex items-center justify-center w-screen h-screen">
    <div
      class="bg-[#FFFFFF] w-[85%] sm:w-[70%] md:w-[50%] lg:w-[40%]  xl:w-[33%] rounded-3xl p-6 sm:p-10 flex flex-col gap-6">
      <span class="text-md sm:text-2xl font-semibold text-center mb-4">Register your account</span>
      <base-input v-model="signup.name" name="fullname" placeholder="Name" />
      <base-input v-model="signup.email" name="email" placeholder="Email address" rules="required|email" />
      <base-input v-model="signup.password" type="password" name="password" placeholder="Password"
        rules="required|password" />
      <base-input v-model="signup.confirmpassword" type="password" name="confirmpassword" placeholder="Confirm Password"
        :rules="`confirm-password:${signup.password}`" />

      <base-button label="Sign Up" theme="default_black" type="primary" @click="registerAdmin"
        :loading="isRegistering" />
      <div>
        <span class="font-normal text-sm sm:text-base">Already have an account, </span>
        <a @click="switchToLogin" class="border-b border-black cursor-pointer font-normal text-sm sm:text-base">
          Login here
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAdminAuthStore } from "~/store/admin_auth";
const adminAuthStore = useAdminAuthStore();
const router = useRouter();
const isRegistering = ref(false);

definePageMeta({
  layout: 'empty',
});

const signup = ref({
  name: '',
  email: '',
  password: '',
  confirmpassword: '',
});

const registerAdmin = async () => {
  const { $toast } = useNuxtApp();
  try {
    isRegistering.value = true;
    const payload = {
      name: signup.value.name,
      email: signup.value.email,
      password: signup.value.password,
      confirmPassword: signup.value.confirmpassword,
    };
    const response = await adminAuthStore.registerAdmin(payload);
    console.log(response)

    if (response.status === 201) {
      console.log("Admin Registration successful:", response);
      $toast.success(response?.data?.message, {
        autoClose: 3000,
      });


      setTimeout(() => {
        switchToLogin();
        signup.value = { name: '', email: '', password: '', confirmpassword: '' };

      }, 3000);

    } else {
      // console.log("Admin Registration failed:", response.response.data.message);
      $toast.error(response?.response?.data?.message);

    }
  } catch (error) {
    // console.error("Error during admin registration:", error);
    $toast.error(error || "Error during admin registration");

  } finally {
    isRegistering.value = false;
  }
};

function switchToLogin() {
  router.push('/login');
}
</script>