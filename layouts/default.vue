<template>
  <div>
    <div class="fixed top-0 left-0 right-0 z-50">
      <base-navbar />
    </div>
    
    <main class="pt-[height]" >
      <slot />
    </main>

    <base-footer />
  </div>
</template>
