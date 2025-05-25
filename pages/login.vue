<template>
    <div class="bg-[#FAFAFA] flex items-center justify-center w-screen h-screen">
        <div
            class="bg-[#FFFFFF] w-[85%] sm:w-[70%] md:w-[50%] lg:w-[40%]  xl:w-[33%] rounded-3xl p-6 sm:p-10 flex flex-col gap-6">
            <span class="text-md sm:text-2xl font-semibold text-center mb-4">Sign in to your account</span>
            <base-input v-model="signin.email" name="email" placeholder="Email address" rules="required|email" />
            <base-input v-model="signin.password" type="password" name="password" placeholder="Password"
                rules="required|password" />
            <div class="flex items-center justify-between ">
                <div class="gap-[4px] sm:gap-[10px] flex items-center">
                    <label class="relative inline-block size-[19px]">
                        <input v-model="rememberMe" type="checkbox"
                            class="peer appearance-none w-full h-full border border-[#E4E4E7] rounded-md cursor-pointer checked:bg-white" />
                        <svg class="absolute top-0 left-0 w-full h-full hidden peer-checked:block pointer-events-none"
                            viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"
                            stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </label>
                    <label class="text-[#090914] text-sm font-normal">Remember me</label>
                </div>

                <button @click=""
                    class=" text-[#000000] font-normal text-sm hover:scale-95 transition duration-300 ease-in-out">Forgot
                    password?</button>
            </div>
            <base-button label="Sign In" theme="default_black" type="primary" @click="loginadmin" :loading="isLoggingIn" />
        </div>
    </div>
</template>

<script setup>
import { useAdminAuthStore } from "~/store/admin_auth";
const adminAuthStore = useAdminAuthStore();
const router = useRouter();
const isLoggingIn = ref(false);

definePageMeta({
    layout: 'empty',
});

const rememberMe = ref(false)
const signin = ref({
    email: '',
    password: '',

});

const loginadmin = async () => {
  const { $toast } = useNuxtApp();
  try {
    isLoggingIn.value = true;
    const payload = {
      email: signin.value.email,
      password: signin.value.password,
    };
    const response = await adminAuthStore.loginAdmin(payload);
    
    if (response.status === 200) {
      console.log("Login successful:", response);
      $toast.success(response?.data?.message, {
        autoClose: 3000,
      });

       setTimeout(() => {
        switchToProducts();
        signin.value = { email: '', password: '' };
      }, 2000);   
    } else {
      console.log("Login failed:", response);
       $toast.error(response?.response?.data?.message);
    }
  } catch (error) {
    console.error("Error during login:", error);
    $toast.error(error || "Error during admin login");
  } finally {
    isLoggingIn.value = false;
  }
};

function switchToProducts(){
    router.push('/products')
}
</script>