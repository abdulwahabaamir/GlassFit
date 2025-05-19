<template>
    <div class="bg-[#FAFAFA] flex items-center justify-center w-screen h-screen">
        <div class="bg-[#FFFFFF] w-[85%] sm:w-[70%] md:w-[50%] lg:w-[40%]  xl:w-[33%] rounded-3xl p-6 sm:p-10 flex flex-col gap-6">
            <span class="text-md sm:text-2xl font-semibold text-center mb-4">Sign in to your account</span>
            <base-input v-model="signin.email" name="email" placeholder="Email address" rules="required|email" />
            <base-input v-model="signin.password" type="password" name="password" placeholder="Password" rules="required|password" />
            <div class="flex items-center justify-between ">
                <div class="gap-[4px] sm:gap-[10px] flex items-center">
                    <input type="checkbox" id="rememberme" name="rememberme" value="rememberme" class="size-[19px]">
                    <label for="" class="text-[#090914] text-sm font-normal">Remember me</label>
                </div>
                <button @click=""
                    class=" text-[#000000] font-normal text-sm hover:scale-95 transition duration-300 ease-in-out" >Forgot password?</button>
            </div>
            <base-button label="Sign In" theme="default_black" type="primary" @click="$router.push('/products')" />
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'empty',
});

const signin = ref({
    email: '',
    password: '',

});
</script>