<template>
  <div>
    <div class="relative w-screen h-screen bg-cover bg-top" style="background-image: url('/icons/image.png');">

      <div class="absolute top-[40%] left-6 md:left-20 flex flex-col gap-10 md:gap-20 max-w-[90%] md:max-w-xl">

        <div class="text-black font-bold text-3xl md:text-5xl lg:text-6xl leading-snug">
          Changing the game<br />
          with Meta AI
        </div>



        <div class="flex flex-col sm:flex-row gap-4">
          <button class="text-black text-sm md:text-base font-medium px-6 py-3 bg-white ">
            Shop the Collection
          </button>
          <button class="text-black text-sm md:text-base font-medium px-6 py-3 bg-white/10 border border-white ">
            Discover More
          </button>
        </div>

      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 w-screen h-screen">
      <div class="bg-cover bg-top h-full w-full" style="background-image: url('/icons/pic1.png');">
        <input type="text" placeholder="Men"
          class="w-full sm:w-[300px] md:w-[400px] h-[51px] p-[20px] placeholder-black text-base font-medium " />
      </div>
      <div class="bg-cover bg-top h-full w-full" style="background-image: url('/icons/pic2.png');"></div>
      <div class="bg-cover bg-top h-full w-full" style="background-image: url('/icons/pic3.png');"></div>
    </div>

    <div>
      <div class="bg-cover bg-top h-screen w-screen" style="background-image: url('/icons/Background.png');"></div>

    </div>

  </div>
</template>
