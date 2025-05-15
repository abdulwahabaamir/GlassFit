<template>
    <div class="bg-[#F2F2F2] flex items-center justify-center w-screen h-screen">
        <div class="bg-[#FFFFFF] w-[533px] rounded-3xl p-10 flex flex-col gap-6">
            <span class="text-2xl font-semibold text-center mb-4">Sign in to your account</span>
            <base-input v-model="signin.email" name="email" placeholder="Email address" rules="required|email" />
            <base-input v-model="signin.password" type="password" name="password" placeholder="Password" rules="required|password" />
            <div class="flex items-center justify-between ">
                <div class="gap-[10px] flex items-center">
                    <input type="checkbox" id="rememberme" name="rememberme" value="rememberme" class="size-[19px]">
                    <label for="" class="text-[#090914] text-sm font-normal">Remember me</label>
                </div>
                <base-button label="Forgot password?" theme="link" type="primary" @click=""
                    class="w-[135px]" />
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