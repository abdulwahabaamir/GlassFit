<template>
  <div>
    <div class="relative bg-cover bg-top min-h-screen w-full" style="background-image: url('/icons/image.png');">

      <div class="absolute top-[40%] left-6 md:left-20 flex flex-col gap-10 md:gap-20 max-w-[90%] md:max-w-xl">
        <div class="text-black font-bold text-3xl md:text-5xl lg:text-6xl ">
          <h1 class="mb-[10px]">Changing the game</h1>
          <span>with Meta AI</span>
        </div>
       
        



        <div class="flex flex-col sm:flex-row gap-4">
          <base-button 
  theme="default_white" 
  type="primary"
  @click="$router.push('/glasses')"
>
  Shop the Collection
</base-button>
          <button
            class="text-black text-sm md:text-base font-medium px-6 py-3 bg-white/10 border border-white hover:bg-gray-200 ">
            Discover More
          </button>

        </div>

      </div>
    </div>

    <div class="flex h-auto flex-col md:flex-row md:h-[600px]">

      <div class="relative bg-cover bg-top w-full h-[600px] m-[1px] " style="background-image: url('/icons/pic1.png');">
        <base-button theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto">
          Men
        </base-button>
      </div>

      <div class="relative bg-cover bg-top h-[600px] w-full m-[1px]" style="background-image: url('/icons/pic2.png');">
        <base-button theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto">
          Women
        </base-button>
      </div>

      <div class="relative bg-cover bg-top h-[600px] w-full m-[1px]" style="background-image: url('/icons/pic3.png');">
        <base-button theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto">
          Kids
        </base-button>

      </div>

    </div>


    <div>
      <div class="relative bg-cover bg-top h-[75vh] sm:h-[700px] w-full "
        style="background-image: url('/icons/Background.png');">

        <div class="absolute top-[25%] left-[8%] flex gap-4 sm:gap-6 ">
          <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#FFFFFF]"></div>
          <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#FFFFFF]"></div>
          <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#FFFFFF]"></div>
        </div>

        <div class="absolute top-[40%] left-[8%] w-[90%] max-w-[700px] mt-[20px]">
          <div class="text-white font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Prescription Clear
          </div>
          <div class="text-white text-sm sm:text-[20px] sm:font-[400] mt-4 mb-6 md:w-[651px] ">
            Classic clear lenses are perfect for those looking for uncompromised style and first-class clarity.
          </div>

          <base-button theme="default_white" type="primary" @click="">
            Shop Now
          </base-button>
        </div>

        <div class="absolute bottom-0 left-0 w-full ">
          <div class="flex justify-center  sm:flex-row items-center gap-4 py-4">

            <base-button theme="link" type="whiteunderline" @click="" class="w-[700px]">
              Eyeglasses
            </base-button>
            <base-button theme="link" type="whiteunderline" @click="" class="w-[700px]">
              Sunglasses
            </base-button>
          </div>
        </div>

      </div>
    </div>


  </div>
</template>
