<template>
    <svg 
        width="12px" 
        height="12px" 
        viewBox="0 0 14 14" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <path 
            d="M6.99996 1.16699V12.8337M1.16663 7.00033H12.8333" 
            :stroke="color" 
            stroke-width="1.67" 
            stroke-linecap="round" 
            stroke-linejoin="round"
        />
    </svg>
</template>

<script setup>
defineProps({
    color: {
        type: String,
        default: 'black'
    }
})
</script>