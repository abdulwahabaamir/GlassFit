<template>
  <div>

    <div class=" md:hidden relative bg-cover bg-top min-h-screen w-full"
      style="background-image: url('/icons/image_s.png');">
      <div class="absolute top-[65%] left-10 flex flex-col gap-6 w-[65%]  transform -translate-y-1/2 ">
        <span class="w-full font-bold text-2xl sm:text-3xl leading-snug ">Changing the game with
          Meta AI</span>
        <div class="flex flex-col sm:flex-row gap-4">
          <base-button label="Shop the Collection" theme="default_white" type="primary"
            @click="$router.push('/glasses')" />
          <base-button label="Discover More" theme="default_color" type="gray" />
        </div>
      </div>
    </div>
    <div class="hidden md:block relative bg-cover bg-top min-h-screen w-full"
      style="background-image: url('/icons/image.png');">

      <div
        class="absolute md:top-[65%] left-20 flex flex-col gap-10 md:w-[50%] xl:w-[670px] transform -translate-y-1/2">
        <span class="w-full font-bold  text-4xl lg:text-5xl xl:text-7xl !leading-snug ">Changing the game with
          Meta AI</span>

        <div class="flex gap-4">
          <base-button label="Shop the Collection" theme="default_white" type="primary"
            @click="$router.push('/glasses')" />
          <base-button label="Discover More" theme="default_color" type="gray" />
        </div>
      </div>
    </div>


    <div class="flex flex-col md:flex-row">
  <div class="relative w-full h-[600px] m-[1px] overflow-hidden">
    <BoyImage customClass="absolute inset-0 w-full h-full object-cover" />
    <base-button 
      label="Men" 
      theme="default_white" 
      type="primary"
      class="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%]" 
    />
  </div>

  <div class="relative w-full h-[600px] m-[1px] overflow-hidden">
    <GirlImage customClass="absolute inset-0 w-full h-full object-cover" />
    <base-button 
      label="Women" 
      theme="default_white" 
      type="primary"
      class="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%]" 
    />
  </div>

  <div class="relative w-full h-[600px] m-[1px] overflow-hidden">
    <KidImage customClass="absolute inset-0 w-full h-full object-cover" />
    <base-button 
      label="Kids" 
      theme="default_white" 
      type="primary"
      class="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%]" 
    />
  </div>
</div>

    <!-- <div class="flex h-auto flex-col md:flex-row md:h-[600px]">
      <div class="relative bg-cover bg-top w-full h-[600px] m-[1px] " style="background-image: url('/icons/pic1.png');">
        <base-button label="Men" theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto" />
      </div>

      <div class="relative bg-cover bg-top h-[600px] w-full m-[1px]" style="background-image: url('/icons/pic2.png');">
        <base-button label="Women" theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto" />
      </div>

      <div class="relative bg-cover bg-top h-[600px] w-full m-[1px]" style="background-image: url('/icons/pic3.png');">
        <base-button label="Kids" theme="default_white" type="primary"
          classes="absolute bottom-[7%] left-1/2 transform -translate-x-1/2 w-[90%] max-w-auto" />
      </div>

    </div> -->

    <div class="relative bg-cover bg-top h-[75vh] sm:h-[700px] w-full "
      style="background-image: url('/icons/prescription2.png');">

      <div class="absolute top-[25%] left-[8%] flex gap-4 sm:gap-6 ">
        <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#FFFFFF]"></div>
        <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#FFFFFF]"></div>
        <div class="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#FFFFFF]"></div>
      </div>

      <div class="absolute top-[40%] left-[8%] w-[90%] max-w-[700px] mt-[20px]">
        <div class="text-white font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
          Prescription Clear
        </div>
        <div class="text-white text-sm sm:text-[20px] sm:font-normal mt-4 mb-6 md:w-[651px] ">
          Classic clear lenses are perfect for those looking for uncompromised style and first-class clarity.
        </div>

        <base-button label="Shop Now" theme="default_white" type="primary" @click="" />
      </div>

      <div class="absolute bottom-0 left-0 w-full ">
        <div class="flex justify-center  sm:flex-row items-center gap-4 py-4">
          <base-button label="Eyeglasses" theme="link" type="whiteunderline" @click="" class="w-[700px]" />
          <base-button label="Sunglasses" theme="link" type="whiteunderline" @click="" class="w-[700px]" />
        </div>
      </div>
    </div>

    <div class="w-full h-auto sm:h-[500px] flex flex-col sm:flex-row overflow-hidden ">
      <div class="w-full sm:w-[40%] flex flex-col gap-6 justify-center pl-10 md:pl-20  py-4 ">
        <span class="font-bold text-3xl md:text-5xl lg:text-6xl">RANGE ROVER</span>
        <span class="text-gray-600 text-base font-normal">Peerless refinement.</span>
        <span class="text-gray-500 text-sm font-normal">European models shown</span>

        <base-button label="EXPLORE" theme="default_black" type="primary"
          class="flex items-center justify-between w-[120px] sm:w-[155px] gap-2">
           <template #icon>
          <img src="/icons/arrow-right-solid.svg" class="size-4" alt="Arrow icon" />
    
  </template>
        </base-button>

        <base-button label="BUILD AND RESERVE" theme="link" type="primary" class="flex items-center justify-between w-[160px] sm:w-[186px] gap-2">
        <template #icon>
          <img src="/icons/dropdown2.png" class="w-4 h-2 -rotate-90" alt="Dropdown icon" />
        </template> 
        </base-button>
      </div>

      <div class="w-full sm:w-[60%] h-full flex flex-col gap-[2%]  ">
        <div class="flex gap-4 h-[44%]">
          <img src="/icons/pexels-designecologist-975668.jpg" alt="" class="w-1/2 object-cover " />
          <img src="/icons/pexels-donaldtong94-39716.jpg" alt="" class="w-1/2 object-cover " />
        </div>
        <div class="flex gap-4 h-[54%]">
          <img src="/icons/pexels-alexandr-borecky-128389-393044.jpg" alt=""
            class="w-[30%] object-cover border border-gray-100" />
          <img src="/icons/pexels-alexandr-borecky-128389-393043.jpg" alt="" class="w-[70%] object-cover " />
        </div>
      </div>

    </div>



  </div>
</template>
