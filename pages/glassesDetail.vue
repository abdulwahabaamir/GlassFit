<template>
    <div class="bg-white py-[90px] ">
        <div class=" w-full h-[40px] flex flex-row  bg-[#F5F5F5] items-center justify-center ">
            <span class="font-semibold text-xs sm:text-base">50% off Lens Upgrades (Code: Lense50)</span>
        </div>
        <div class="px-8 sm:px-10 md:px-8 lg:px-20 flex flex flex-col md:flex-row mt-10 gap-6 md:gap-2 lg:gap-6">

            <div class="md:w-[50%]">
                <!-- Main Image -->
                <div class="bg-[#F5F5F5] h-[200px] sm:h-[250px] md:h-[400px] flex items-center justify-center">
                    <img v-if="activeImages.length" :src="activeImages[0]" alt="Main glasses image"
                        class="max-h-full max-w-full object-contain" />
                </div>

                <!-- Sub-Images -->
                <div class="grid grid-cols-2 gap-1 mt-[5px]">
                    <img v-for="(img, idx) in activeImages.slice(1)" :key="idx" :src="img" alt="Sub image"
                        class="w-full h-full object-cover" />
                </div>

                <div class="flex flex-row justify-center mt-2 mb-12">
                    <base-button label="View More" theme="link" type="blackunderline" @click="" class="w-[80px]" />

                </div>

                <div class="mt-6 w-full overflow-x-auto hidden md:block">
                    <div class="flex flex-wrap justify-between items-start gap-4">
                        <span class="text-xl sm:text-2xl font-semibold">Frame measurements</span>

                        <div class="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                            <span class="text-sm sm:text-base font-normal">Not sure what's your size?</span>
                            <button @click="" type="button" class="text-sm sm:text-base font-normal ">
                                Find My Size
                            </button>
                        </div>
                    </div>

                    <div class="overflow-x-auto mt-4">
                        <table class="w-full table-fixed border-collapse text-xs sm:text-base">
                            <thead>
                                <tr>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4]  sm:p-2 text-center text-[#818A8F] font-normal">
                                        Lens Width</th>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal">
                                        Lens Height</th>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal">
                                        Bridge Width</th>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal">
                                        Temple Length</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_4.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base  font-normal">
                                            59 mm/2.32"</div>
                                    </td>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_3.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base font-normal">
                                            45 mm/1.77"</div>
                                    </td>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_2.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base font-normal">
                                            18 mm/0.71"</div>
                                    </td>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_1.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[9px] sm:text-base md:text-xs lg-text-base font-normal">
                                            137 mm/5.39"</div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>


                <div class="mt-10 w-full hidden md:block">
                    <span class="text-lg sm:text-2xl font-semibold">Frame specs</span>

                    <table class="w-full border-collapse table-auto mt-2 ">
                        <tbody>
                            <tr v-for="(row, index) in frameSpecs" :key="index" class="border-b border-[#E8EBED] ">
                                <td
                                    class="p-1 sm:p-4  md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.key1 }}
                                </td>
                                <td
                                    class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.value1 }}
                                </td>
                                <td
                                    class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.key2 }}
                                </td>
                                <td
                                    class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.value2 }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>


                <!-- first div end -->
            </div>


            <!-- second div start -->
            <div class="md:w-[50%] md:ml-8 flex flex-col gap-2">
                <span class="text-lg sm:text-2xl lg:text-4xl font-semibold">Oakley 009417 Holbrook XL</span>
                <StarRating :modelValue="4.7" />
                <div class="flex flex-row  items-center gap-4">
                    <span class="font-semibold text-2xl ">$224</span>
                    <div
                        class="bg-[#EAB02F] flex flex-row w-[107px] h-[24px] rounded-sm justify-center items-center gap-2">
                        <img src="/icons/whitetick.png" alt="" class="w-[11px] h-[7.5px]">
                        <span class="text-xs font-normal text-[#FFFFFF]">Price Match</span>
                    </div>
                </div>
                <!-- Frame Color Selector -->
                <span class="text-2xl font-semibold mt-6 mb-2">Choose frame color</span>
                <div class="flex flex-col sm:flex-row gap-2 mb-4">
                    <div v-for="(images, index) in frameImages[currentGlassesId]?.length || 0" :key="index"
                        @click="selectImage(index)" class="cursor-pointer size-[82px]"
                        :class="{ 'border border-[#000000]': selectedImage === index }">
                        <img :src="frameImages[currentGlassesId][index][0]" alt="Frame preview" class="size-[80px]" />
                    </div>
                </div>


                <span class="text-base font-normal flex flex-wrap items-center gap-1">
                    Pay over time with
                    <b class="font-semibold mx-1">Klarna</b>,
                    <b class="font-semibold mx-1">PayPal</b> or
                    <b class="font-semibold mx-1">Affirm</b>
                    <img src="/icons/questionmark.png" alt="Info" class="w-4 h-4 ml-1 inline-block" />
                </span>

                <div>
                    <div class="flex flex-row gap-2 items-center">
                        <img src="/icons/blacktick.png" class="h-[7.5px] w-[11px]">
                        <span class="text-base font-normal">Prescription eligible</span>
                    </div>
                    <div class="flex flex-row gap-2 items-start"> <!-- Changed to items-start -->
                        <div class="flex gap-2 items-center flex-shrink-0"> <!-- Wrapped tick and text -->
                            <img src="/icons/blacktick.png" class="h-[7.5px] w-[11px]">
                            <span class="text-base font-normal">Free shipping and returns</span>
                        </div>
                        <img src="/icons/questionmark.png" class="size-[16px] mt-[2px]"> <!-- Added small margin-top -->
                    </div>
                    <div class="flex flex-row gap-2 items-start"> <!-- Changed to items-start -->
                        <div class="flex gap-2 items-center flex-shrink-0"> <!-- Wrapped tick and text -->
                            <img src="/icons/blacktick.png" class="h-[7.5px] w-[11px]">
                            <span class="text-base font-normal">100% money back guaranteed</span>
                        </div>
                        <img src="/icons/questionmark.png" class="size-[16px] mt-[2px]"> <!-- Added small margin-top -->
                    </div>
                </div>
                <div class="flex flex-row gap-10 items-center my-6">
                    <span class="text-base  font-medium"><b>Size:</b> Extra Large</span>
                    <base-button theme="link" type="blackunderline" @click="" class="w-[106px]">
                        Find Your Size
                    </base-button>
                </div>
                <div class="flex flex-row gap-4 mb-4">
                    <input id="default-checkbox" type="checkbox" value="" class="size-6 mt-[7px] ">
                    <h1 class=" flex flex-row text-justify w-[94%]">
                        By clicking this box, I confirm that the prescription values entered above are taken from a
                        unexpired written prescription issued to me, signed by a licensed optometrist or
                        ophthalmologist.
                    </h1>
                </div>
                <base-button label="Add to Cart" theme="default_black" type="primary"
                    @click="$router.push('/review')" />
                <base-button label="Select Lenses" theme="ghost" type="primary" @click="scrollToLenses" />
                <!-- <base-button label="Select Lenses" theme="ghost" type="primary" @click="" /> -->



                <div class="mt-10">
                    <span class="text-xl sm:text-2xl font-semibold">Choose your vision need</span>

                    <div v-for="(vision, index) in visionOptions" :key="index" @click="selectVision(index)"
                        selectedVision
                        class="flex flex-col sm:flex-row  gap-6 p-6 md:px-2 lg:p-6 mt-4 border  sm:items-center cursor-pointer"
                        :class="{
                            'border-[#000000] ': selectedVision === index,
                            'border-[#D9D9D9]': selectedVision !== index
                        }">
                        <img :src="vision.image" :alt="vision.type"
                            class="w-[115px] h-[91px] md:w-[90px] md:h-[70px] lg:w-[115px] lg:h-[91px]">
                        <div class="flex flex-col">
                            <span class="text-xl font-semibold">{{ vision.type }}</span>
                            <span class="text-base font-normal text-justify">{{ vision.description }}</span>
                        </div>
                    </div>
                </div>

                <!-- <div class="mt-10">
                    <span class="text-2xl font-semibold">Vision information</span>
                    <div class="flex flex-row items-center justify-between pt-4">
                        <div class="flex items-center gap-1 sm:gap-2">
                            <input id="default-radio-1" type="radio" name="vision" class="size-[18px]"
                                value="single vision" v-model="selectedVisionInformation" />
                            <label for="default-radio-1" class="text-sm sm:text-base font-normal">Single vision</label>
                        </div>
                        <div class="flex items-center gap-1 sm:gap-2">
                            <input id="default-radio-2" type="radio" name="vision" class="size-[18px]"
                                value="progressive vision" v-model="selectedVisionInformation" />
                            <label for="default-radio-2" class="text-sm sm:text-base font-normal">Progressive
                                vision</label>
                        </div>
                    </div>
                </div> -->


                <div class="flex flex-col  gap-2 mt-8">
                    <span class="text-xl sm:text-2xl font-semibold">Enter your prescription</span>
                    <span class="text-base font-normal text-[#818A8F] text-justify">Add you prescription values, we’ll
                        show you the
                        perfect lens for your vision needs.</span>

                    <div class="flex items-center gap-1  sm:gap-2"><span class="text-base sm:text-lg font-semibold">How
                            to read your
                            prescription</span><img src="/icons/i.png" class="size-4"></div>
                    <div class="flex items-center gap-2">
                        <input id="default-checkbox-2" type="checkbox" value="" class="size-4 sm:size-6 ">
                        <span class="text-sm sm:text-base font-normal ">Same prescription for both eyes</span>
                    </div>
                </div>

                <div class="my-4">
                    <table class="min-w-full">
                        <thead>
                            <tr class="">
                                <th class="border-2 border-[#E8EBED] "></th>
                                <th
                                    class="border-t-2 border-l-2 border-[#E8EBED] bg-[#F1F3F4] p-1 sm:p-2 text-left text-xs sm:text-base font-normal">
                                    Sphere (SPH)</th>
                                <th
                                    class="border-t-2 border-[#E8EBED] bg-[#F1F3F4] p-1 sm:p-2 text-left text-xs sm:text-base font-normal">
                                    Cylinder (CYL)</th>
                                <th
                                    class="border-t-2 border-r-2 border-[#E8EBED] bg-[#F1F3F4] p-1 sm:p-2 text-left text-xs sm:text-base font-normal">
                                    Axis</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 font-semibold text-xs sm:text-base ">OD
                                    (Right eye)</td>

                                <!-- SPH Dropdown Right -->
                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                                    <div class="relative">
                                        <button @click.stop="toggleDropdown('sphRight')"
                                            class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal">
                                            {{ selected.sphRight || '0.00' }}
                                            <img src="/icons/dropdown2.png" alt="dropdown"
                                                class="w-[12px] sm:w-[19px] h-[6px] sm:h-[9px]">
                                        </button>
                                        <div v-if="activeDropdown === 'sphRight'"
                                            class="absolute left-0 mt-1 w-full bg-white shadow-lg  z-10">
                                            <button v-for="option in sphOptions" :key="option"
                                                @click.stop="selectOption('sphRight', option)"
                                                class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100">
                                                {{ option }}
                                            </button>
                                        </div>
                                    </div>
                                </td>

                                <!-- CYL Dropdown Right -->
                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                                    <div class="relative">
                                        <button @click.stop="toggleDropdown('cylRight')"
                                            class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal ">
                                            {{ selected.cylRight || '0.00' }}
                                            <img src="/icons/dropdown2.png" alt="dropdown"
                                                class="w-[12px] sm:w-[19px] h-[6px] sm:h-[9px]">
                                        </button>
                                        <div v-if="activeDropdown === 'cylRight'"
                                            class="absolute left-0 mt-1 w-full bg-white shadow-lg  z-10">
                                            <button v-for="option in cylOptions" :key="option"
                                                @click.stop="selectOption('cylRight', option)"
                                                class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100">
                                                {{ option }}
                                            </button>
                                        </div>
                                    </div>
                                </td>

                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 text-xs sm:text-base">
                                    <input type="text" class="w-full bg-transparent focus:outline-none" />
                                </td>
                            </tr>

                            <tr>
                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 font-semibold text-xs sm:text-base">OS
                                    (Left eye)</td>

                                <!-- SPH Dropdown Left -->
                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                                    <div class="relative">
                                        <button @click.stop="toggleDropdown('sphLeft')"
                                            class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal">
                                            {{ selected.sphLeft || '0.00' }}
                                            <img src="/icons/dropdown2.png" alt="dropdown"
                                                class="w-[12px] sm:w-[19px] h-[6px] sm:h-[9px]">
                                        </button>
                                        <div v-if="activeDropdown === 'sphLeft'"
                                            class="absolute left-0 mt-1 w-full bg-white shadow-lg  z-10">
                                            <button v-for="option in sphOptions" :key="option"
                                                @click.stop="selectOption('sphLeft', option)"
                                                class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100">
                                                {{ option }}
                                            </button>
                                        </div>
                                    </div>
                                </td>

                                <!-- CYL Dropdown Left -->
                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 relative">
                                    <div class="relative">
                                        <button @click.stop="toggleDropdown('cylLeft')"
                                            class="w-full text-left flex items-center justify-between px-1 sm:px-3 sm:py-1 text-sm sm:text-base font-normal">
                                            {{ selected.cylLeft || '0.00' }}
                                            <img src="/icons/dropdown2.png" alt="dropdown"
                                                class="w-[12px] sm:w-[19px] h-[6px] sm:h-[9px]">
                                        </button>
                                        <div v-if="activeDropdown === 'cylLeft'"
                                            class="absolute left-0 mt-1 w-full bg-white shadow-lg  z-10">
                                            <button v-for="option in cylOptions" :key="option"
                                                @click.stop="selectOption('cylLeft', option)"
                                                class="block w-full text-left px-2 py-1 sm:px-4 sm:py-2 hover:bg-gray-100">
                                                {{ option }}
                                            </button>
                                        </div>
                                    </div>
                                </td>

                                <td class="border-2 border-[#E8EBED] p-1 sm:p-2 text-xs sm:text-base">
                                    <input type="text" class="w-full bg-transparent focus:outline-none" />
                                </td>

                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="flex items-center gap-2"><span class="text-xs sm:text-lg font-semibold">How to measure your
                        pupillary
                        distance?</span><img src="/icons/i.png" class="size-[12px] sm:size-[16px]"></div>

                <div class="w-full max-w-md border border-[#E8EBED] rounded relative">
                    <div class="grid grid-cols-2 items-center px-2 sm:px-4 py-2">
                        <div class="font-semibold text-xs sm:text-base">PD (Pupillary distance)</div>
                        <!-- Dropdown trigger + menu -->
                        <div class="relative flex justify-between items-center border-l border-[#E8EBED] pl-4 cursor-pointer  "
                            @click="toggleDropdown_2('pd_2')">
                            <span class="text-xs sm:text-base font-normal">{{ selected_2.pd_2 || '63' }}</span>
                            <img src="/icons/dropdown.png" alt="dropdown"
                                class="w-[12px] sm:w-[19px] h-[6px] sm:h-[9px]">

                            <!-- Dropdown menu -->
                            <div v-if="activeDropdown_2 === 'pd_2'"
                                class="absolute left-0 top-full mt-2 w-28 bg-white shadow-md border border-gray-200 rounded z-10">
                                <button v-for="option in pdOptions_2" :key="option"
                                    @click.stop="selectOption_2('pd_2', option)"
                                    class="block w-full text-left px-4 py-2 hover:bg-gray-100">
                                    {{ option }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-2 mt-2 mb-8">
                    <input id="default-checkbox-3" type="checkbox" value="" class="size-6 ">
                    <span class="text-base font-normal ">I have 2 PD numbers</span>
                </div>


                <div class="mt-6 w-full overflow-x-auto md:hidden">
                    <div class="flex flex-wrap justify-between items-start gap-4">
                        <span class="text-xl sm:text-2xl font-semibold">Frame measurements</span>

                        <div class="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                            <span class="text-sm sm:text-base font-normal">Not sure what's your size?</span>
                            <button @click="" type="button" class="text-sm sm:text-base font-normal ">
                                Find My Size
                            </button>
                        </div>
                    </div>

                    <div class="overflow-x-auto mt-4">
                        <table class="w-full table-fixed border-collapse text-xs sm:text-base">
                            <thead>
                                <tr>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4]  sm:p-2 text-center text-[#818A8F] font-normal">
                                        Lens Width</th>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal">
                                        Lens Height</th>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal">
                                        Bridge Width</th>
                                    <th
                                        class="border-2 border-[#E8EBED] bg-[#F1F3F4] sm:p-2 text-center text-[#818A8F] font-normal">
                                        Temple Length</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_4.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base  font-normal">
                                            59 mm/2.32"</div>
                                    </td>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_3.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base font-normal">
                                            45 mm/1.77"</div>
                                    </td>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_2.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[10px] sm:text-base md:text-xs lg-text-base font-normal">
                                            18 mm/0.71"</div>
                                    </td>
                                    <td class="border-2 border-[#E8EBED] py-4 text-center">
                                        <img src="/icons/frame_measure_1.png" alt="" class="w-[60px] h-[26px] mx-auto">
                                        <div class="mt-2 text-[9px] sm:text-base md:text-xs lg-text-base font-normal">
                                            137 mm/5.39"</div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>


                <div class="mt-10 w-full  md:hidden">
                    <span class="text-lg sm:text-2xl font-semibold">Frame specs</span>

                    <table class="w-full border-collapse table-auto mt-2 ">
                        <tbody>
                            <tr v-for="(row, index) in frameSpecs" :key="index" class="border-b border-[#E8EBED] ">
                                <td
                                    class="p-1 sm:p-4  md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.key1 }}
                                </td>
                                <td
                                    class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.value1 }}
                                </td>
                                <td
                                    class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] bg-[#F1F3F4] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.key2 }}
                                </td>
                                <td
                                    class="p-1 sm:p-4 md:p-2 lg:p-4 font-normal border-2 border-[#E8EBED] break-words align-top text-[10px] sm:text-base md:text-xs lg:text-base">
                                    {{ row.value2 }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div ref="lensSection" class="flex flex-col gap-4">
                    <span class="text-base sm:text-lg md:text-2xl font-semibold">Choose your lens color</span>
                    <div class="flex flex-col sm:flex-row  gap-6 md:gap-2  lg:gap-6">
                        <div v-for="(lens, index) in lensOptions" :key="index" @click="selectLens(index)"
                            class="w-[164px] h-[213px] flex flex-col items-center justify-center gap-2 cursor-pointer border"
                            :class="{
                                'border-[#000000] ': selectedLens === index,
                                'border-[#D9D9D9]': selectedLens !== index
                            }">
                            <img :src="lens.image" :alt="lens.color">
                            <span class="text-xl font-semibold">{{ lens.color }}</span>
                            <span class="text-base font-normal">{{ lens.type }}</span>
                        </div>
                    </div>
                </div>


                <!-- main second div end-->
            </div>
        </div>
    </div>
</template>
<script setup>
const route = useRoute();

const lensSection = ref(null)

const scrollToLenses = () => {
    lensSection.value?.scrollIntoView({ behavior: 'smooth' })
}
// const selectedVisionInformation = ref('single');

// watch(selectedVisionInformation, (newValue) => {
//     console.log('Selected Vision Information:', newValue);
// });




const activeDropdown = ref(null);

const selected = reactive({
    sphRight: null,
    cylRight: null,
    sphLeft: null,
    cylLeft: null,
});

const sphOptions = ['+2.00', '+1.00', '0.00', '-1.00', '-2.00'];
const cylOptions = ['+2.00', '+1.00', '0.00', '-1.00', '-2.00'];

function toggleDropdown(field) {
    activeDropdown.value = activeDropdown.value === field ? null : field;
}

function selectOption(field, value) {
    selected[field] = value;
    activeDropdown.value = null;
}
const activeDropdown_2 = ref(null);

const selected_2 = reactive({
    pd_2: null,
});

const pdOptions_2 = ['60', '61', '62', '63', '64', '65'];

function toggleDropdown_2(field) {
    activeDropdown_2.value = activeDropdown_2.value === field ? null : field;
}

function selectOption_2(field, value) {
    selected_2[field] = value;
    activeDropdown_2.value = null;
}

// frame specs
// In your <script setup> or data section
const frameSpecs = [
    { key1: "Size", value1: "Extra Large", key2: "Color", value2: "Matte Black" },
    { key1: "Material", value1: "Plastic", key2: "Gender", value2: "Men" },
    { key1: "Shape", value1: "Square", key2: "Type", value2: "Full-Rim" },
    { key1: "Spring Hinges", value1: "Yes", key2: "Lens Feature", value2: "Polarized" },
    { key1: "Progressive/Bifocal eligible", value1: "Yes", key2: "Gender", value2: "Men" },
];



// frame color options
const frameImages = ref({
    1: [
        ["/icons/d0.png", "/icons/d1.png", "/icons/d2.png", "/icons/d3.png", "/icons/d4.png"], // frameColor 0
        ["/icons/g1.png", "/icons/g1.png", "/icons/g1.png", "/icons/g1.png", "/icons/g1.png"], // frameColor 1
        ["/icons/g4.png", "/icons/g4.png", "/icons/g4.png", "/icons/g4.png", "/icons/g4.png"], // frameColor 2
        ["/icons/g3.png", "/icons/g3.png", "/icons/g3.png", "/icons/g3.png", "/icons/g3.png"], // frameColor 3
    ],
    2: [
        ["/icons/d0.png", "/icons/d1.png", "/icons/d2.png", "/icons/d3.png", "/icons/d4.png"],
        ["/icons/g1.png", "/icons/g1.png", "/icons/g1.png", "/icons/g1.png", "/icons/g1.png"],
        ["/icons/g4.png", "/icons/g4.png", "/icons/g4.png", "/icons/g4.png", "/icons/g4.png"],
        ["/icons/g3.png", "/icons/g3.png", "/icons/g3.png", "/icons/g3.png", "/icons/g3.png"],
    ]
});
const selectedImage = ref(0); // Default to first frame color
const currentGlassesId = ref(null);

// Compute active images based on selected ID and frame color
const activeImages = computed(() => {
    if (!currentGlassesId.value || !frameImages.value[currentGlassesId.value]) {
        return [];
    }
    return frameImages.value[currentGlassesId.value][selectedImage.value];
});

// Set the initial glasses ID from route
onMounted(() => {
    currentGlassesId.value = Number(route.query.id) || 1;
});

// Function to select a frame color
const selectImage = (index) => {
    selectedImage.value = index;
};

// const id = computed(() => route.query.id);
// console.log('glasses id', id.value)
// const selectedImage = ref(null);
// const activeImages = ref([]);

// const selectImage = (index) => {
//     selectedImage.value = index;
//     activeImages.value = frameImages.value[index] || [];
//     console.log('Active Image', activeImages.value)
// };



// vision need option
const visionOptions = ref([
    {
        image: '/icons/single_vision.png',
        type: 'Single Vision',
        description: 'Corrects near, intermediate or far-sightedness.'
    },
    {
        image: '/icons/progessive_vision.png',
        type: 'Progressive Vision',
        description: 'Corrects near, intermediate and distant fields of vision in one lens, so you don\'t have to switch glasses.'
    }
]);

const selectedVision = ref(null);
const selectedVisionValue = ref(null);

const selectVision = (index) => {
    selectedVision.value = index;
    selectedVisionValue.value = visionOptions.value[index].type
    console.log('Selected vision:', visionOptions.value[index]);
    console.log('Selected vision Type:', selectedVisionValue.value);

};


// lens option
const lensOptions = ref([
    {
        image: '/icons/lens_3.png',
        color: 'Grey',
        type: 'Transitions®'
    },
    {
        image: '/icons/lens_1.png',
        color: 'Brown',
        type: 'Transitions®'
    },
    {
        image: '/icons/lens_2.png',
        color: 'Normal',
        type: 'Transitions®'
    }
]);

const selectedLens = ref(null);
const selectedLensValue = ref(null);

const selectLens = (index) => {
    selectedLens.value = index;
    selectedLensValue.value = lensOptions.value[index].color;
    console.log('Selected lens:', lensOptions.value[index]);
    console.log('Selected lens Color:', selectedLensValue.value);
};

</script>

<!-- <StarRating :modelValue="4.5" />
<StarRating :modelValue="rating" :readonly="false" @update:modelValue="updateRating" /> -->
