<template>
    <div class="min-h-screen bg-[#f8fafc] p-6 md:p-10 font-['Hind_Siliguri'] text-gray-800">
        <div class="max-w-7xl mx-auto space-y-8">

            <!-- 3. FEATURED TEMPLATES GRID -->
            <div id="templates" class="space-y-4">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Popular photo card templates</h2>
                        <p class="text-xs text-gray-500">Click on your favorite template to start editing instantly</p>
                    </div>
                    <span class="text-xs font-bold text-[#C12684] hover:text-[#2B1B59] hover:underline cursor-pointer">See all (6) →</span>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    <!-- Template Card 1 (Design 1 - Featured) -->
                    <router-link :to="{ name: 'Design_1' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            Popular 🔥
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden flex items-center justify-center p-4">
                                <!-- Tilted Frame Mini Representation -->
                                <div
                                    class="w-44 h-36 bg-[#2B1B59] shadow-lg text-white flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative">
                                    <img src="../../../public/uploads/image/cards/design-1.png" alt="Design 1" class="w-full h-full object-cover">
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    News Photo Card - Design 1
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Professional news photo card editor with tick and bordered image frame.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 1)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    <!-- Template Card 2 (Design 2 - Featured) -->
                    <router-link :to="{ name: 'Design_2' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            Popular 🔥
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden flex items-center justify-center p-4">
                                <!-- Tilted Frame Mini Representation -->
                                <div
                                    class="w-44 h-36 bg-[#2B1B59] shadow-lg text-white flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative">
                                    <img src="../../../public/uploads/image/cards/design-2.png" alt="Design 2" class="w-full h-full object-cover">
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    News Photo Card - Design 2
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Professional news photo card editor with tick and bordered image frame.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 2)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    <!-- Template Card 3 (Design 3 - Featured) -->
                    <router-link :to="{ name: 'Design_3' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            Popular 🔥
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden flex items-center justify-center p-4">
                                <!-- Tilted Frame Mini Representation -->
                                <div
                                    class="w-44 h-36 bg-[#2B1B59] shadow-lg text-white flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative">
                                    <img src="../../../public/uploads/image/cards/design-3.png" alt="Design 3" class="w-full h-full object-cover">
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    News Photo Card - Design 3
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Professional news photo card editor with custom hex colors and calendar date.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 3)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    <!-- Template Card 4 (Design 4 - Red World Map & Social Footer) -->
                    <router-link :to="{ name: 'Design_4' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-red-500 to-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            New ✨
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-red-50 to-rose-50 overflow-hidden flex items-center justify-center p-4">
                                <div
                                    class="w-44 h-36 bg-[#a9050d] shadow-lg text-white flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative rounded-md overflow-hidden">
                                    <img src="../../../public/uploads/image/cards/design-4.png" alt="Design 4" class="w-full h-full object-cover">
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    News Photo Card - Design 4
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Professional news photo card with red world map texture and social channels footer.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 4)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    <!-- Template Card 5 (Design 5 - Breaking News / Floating Red Pill) -->
                    <router-link :to="{ name: 'Design_5' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-red-600 to-rose-700 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            Trending 🔥
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-red-50 to-neutral-100 overflow-hidden flex items-center justify-center p-4">
                                <div
                                    class="w-44 h-36 bg-black shadow-lg text-white flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative rounded-md overflow-hidden">
                                    <img src="../../../public/uploads/image/cards/design-5.png" alt="Design 5" class="w-full h-full object-cover">
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    News Photo Card - Design 5
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Sports and breaking news card with red headline badge, rounded dark text card, and spotlight footer.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 5)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    <!-- Template Card 6 (Design 6 - Quote & Speaker Card) -->
                    <router-link :to="{ name: 'Design_6' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-[#021d6b] to-blue-700 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            New ✨
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-blue-50 to-slate-100 overflow-hidden flex items-center justify-center p-4">
                                <div
                                    class="w-44 h-36 bg-white shadow-lg flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative rounded-md overflow-hidden border border-gray-200">
                                    <svg viewBox="0 0 176 144" class="absolute inset-0 w-full h-full pointer-events-none">
                                        <path d="M 102 0 C 132 38, 156 68, 154 102 C 152 124, 86 134, 0 138 L 0 144 L 176 144 L 176 0 Z" fill="#2B1B59" />
                                        <path d="M 102 0 C 132 38, 156 68, 154 102 C 152 124, 86 134, 0 138" fill="none" stroke="#C12684" stroke-width="3.5" />
                                    </svg>
                                    <div class="relative z-10 p-2.5 flex justify-between items-start">
                                        <span class="text-[8px] font-bold text-[#2B1B59]">LOGO</span>
                                        <span class="bg-[#C12684] text-white text-[7px] font-bold px-1.5 py-0.5 rounded-sm">তারিখ</span>
                                    </div>
                                    <div class="relative z-10 px-2.5 pb-4">
                                        <p class="text-[8px] font-bold text-gray-800 leading-tight">“উক্তি ও বক্তব্য...”</p>
                                        <p class="text-[7px] font-bold text-[#2B1B59] mt-1">বক্তার নাম</p>
                                    </div>
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    Quote Photo Card - Design 6
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Curved navy & red quote card with world map watermark, date ribbon, speaker name, and portrait cutout.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 6)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    <!-- Template Card 7 (Design 7 - Health & Quote Red Wave Card) -->
                    <router-link :to="{ name: 'Design_7' }"
                        class="bg-white rounded-2xl border-2 border-[#2B1B59]/15 shadow-md overflow-hidden hover:shadow-xl hover:border-[#C12684] transition-all duration-300 group flex flex-col justify-between relative cursor-pointer block">
                        <span
                            class="absolute top-3 right-3 z-10 bg-gradient-to-r from-[#9e0000] to-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                            New ✨
                        </span>
                        <div>
                            <div
                                class="relative h-48 bg-gradient-to-br from-red-50 to-slate-100 overflow-hidden flex items-center justify-center p-4">
                                <div
                                    class="w-44 h-36 bg-white shadow-lg flex flex-col justify-between transform group-hover:scale-105 transition duration-300 relative rounded-md overflow-hidden border border-gray-200">
                                    <svg viewBox="0 0 176 144" class="absolute inset-0 w-full h-full pointer-events-none">
                                        <path d="M 0 0 L 176 0 L 176 106 C 150 118, 120 120, 90 110 C 58 100, 28 88, 0 80 Z" fill="#0f766e" />
                                    </svg>
                                    <div class="relative z-10 p-2.5 text-right">
                                        <p class="text-[8px] font-bold text-white leading-tight">পরামর্শ ও উক্তি...</p>
                                        <p class="text-[7px] text-white/80 mt-2">বক্তার নাম</p>
                                    </div>
                                    <div class="relative z-10 h-3 bg-[#042f2e] px-2 flex items-center justify-between text-[6px] text-white">
                                        <span>তারিখ</span>
                                        <span>website</span>
                                    </div>
                                </div>
                                <span
                                    class="absolute top-3 left-3 bg-gradient-to-r from-[#2B1B59] to-[#C12684] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                                    Facebook 1:1
                                </span>
                            </div>
                            <div class="p-5">
                                <h3
                                    class="font-bold text-base text-gray-900 group-hover:text-[#C12684] transition flex items-center gap-2">
                                    Health & Quote Card - Design 7
                                    <span class="w-2 h-2 rounded-full bg-[#C12684] animate-pulse"></span>
                                </h3>
                                <p class="text-xs text-gray-500 mt-1">
                                    Crimson curved wave card with right-aligned quote, speaker cutout on left, logo, and dark maroon footer.
                                </p>
                            </div>
                        </div>
                        <div class="px-5 pb-5 pt-0">
                            <div
                                class="w-full py-2.5 bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:from-[#201344] hover:to-[#a91d71] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-pink-200 transition duration-200">
                                <span>Edit (Design 7)</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </div>
                        </div>
                    </router-link>

                    

                </div>
            </div>

        </div>
    </div>
</template>

<script>
export default {
    name: 'Dashboard',
    data() {
        return {
            // 
        }
    }
}
</script>

<style scoped>

</style>