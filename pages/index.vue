<template>
  <div>
    <div class="relative w-screen h-screen bg-cover bg-top" style="background-image: url('/icons/image.png');">

      <div class="absolute top-[40%] left-6 md:left-20 flex flex-col gap-10 md:gap-20 max-w-[90%] md:max-w-xl">

        <h1 class="text-black font-bold text-3xl md:text-5xl lg:text-6xl leading-snug">
          Changing the game<br />
          with Meta AI
        </h1>



        <div class="flex flex-col sm:flex-row gap-4">
          <!-- <button class="text-black text-sm md:text-base font-medium px-6 py-3 bg-white hover:bg-gray-200">
            Shop the Collection
          </button> -->
          <base-button theme="default_white" type="primary" @click="">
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
        <!-- <button
          class="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 max-w-[400px] w-[90%] h-[51px] bg-white text-black text-base font-medium hover:bg-gray-200">
          Men
        </button> -->
        <base-button theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto">
          Men
        </base-button>
      </div>

      <div class="relative bg-cover bg-top h-[600px] w-full m-[1px]" style="background-image: url('/icons/pic2.png');">
        <!-- <button
          class="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 max-w-[400px] w-[90%] h-[51px] bg-white text-black text-base font-medium hover:bg-gray-200">
          Women
        </button> -->
        <base-button theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto">
          Women
        </base-button>
      </div>

      <div class="relative bg-cover bg-top h-[600px] w-full m-[1px]" style="background-image: url('/icons/pic3.png');">
        <!-- <button
          class="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 max-w-[400px] w-[90%] h-[51px] bg-white text-black text-base font-medium hover:bg-gray-200">
          Kids
        </button> -->
        <base-button theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto">
          Kids
        </base-button>

      </div>

    </div>


    <div>
      <div class="relative bg-cover bg-top min-h-screen w-full "
        style="background-image: url('/icons/Background.png');">

        <div class="absolute top-[25%] left-[8%] flex gap-4 sm:gap-6 ">
          <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#D9D9D9]"></div>
          <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#D9D9D9]"></div>
          <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#D9D9D9]"></div>
        </div>

        <div class="absolute top-[40%] left-[8%] w-[90%] max-w-[700px] mt-[20px]">
          <div class="text-white font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Prescription Clear
          </div>
          <div class="text-white text-sm sm:text-[20px] sm:font-[400] mt-4 mb-6 md:w-[651px] ">
            Classic clear lenses are perfect for those looking for uncompromised style and first-class clarity.
          </div>
          <!-- <button class="w-[119px] h-[51px] bg-white text-black text-base font-medium hover:bg-gray-200">
            Shop Now
          </button> -->
          <base-button theme="default_white" type="primary" @click="">
            Shop Now
          </base-button>
        </div>

        <div class="absolute bottom-0 left-0 w-full ">
          <div class="flex justify-center  sm:flex-row items-center gap-4 py-4">
            <!-- <button class="text-white font-medium text-base w-[700px] h-[51px] border-b-4 border-white ml-[10px]">
              Eyeglasses
            </button> -->
            <base-button theme="link" type="whiteunderline" @click="" class="w-[700px]">
              Eyeglasses
            </base-button>
            <base-button theme="link" type="whiteunderline" @click="" class="w-[700px]">
              Sunglasses
            </base-button>
            <!-- <button class="text-white font-medium text-base w-[700px] h-[51px] ml-[10px]">
              Sunglasses
            </button> -->
          </div>
        </div>

      </div>
    </div>


  </div>
</template>
