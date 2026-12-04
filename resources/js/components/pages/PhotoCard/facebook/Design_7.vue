<template>
  <div class="min-h-screen bg-[#f8fafc] p-4 md:p-10 font-['Hind_Siliguri'] text-gray-800">
    <div class="max-w-6xl mx-auto">

      <!-- হেডার -->
      <div class="mb-8 border-b pb-4 flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Facebook Health & Quote Card Maker</h1>
          <p class="text-sm text-gray-500">লাল কার্ভড ব্যাকগ্রাউন্ড ও বক্তার ছবিসহ নিউজ/হেলথ ফটো কার্ড তৈরি করুন</p>
        </div>
        <router-link :to="{ name: 'dashboard' }" class="text-xs font-bold text-[#C12684] hover:text-[#2B1B59] hover:underline flex items-center gap-1">
          ← ব্যাক টু ড্যাশবোর্ড
        </router-link>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        <!-- বাম পাশ: কার্ড এডিটর -->
        <div class="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-100">
          <div class="flex items-center gap-2 mb-6">
            <span class="w-1.5 h-6 rounded-full" :style="{ backgroundColor: activeTheme.gradStart }"></span>
            <h2 class="text-lg font-bold">কার্ডের তথ্য পরিবর্তন করুন</h2>
          </div>

          <div class="space-y-5">
            <!-- কালার থিম সিলেক্টর -->
            <div>
              <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">কার্ডের কালার থিম</label>
              <div class="flex flex-wrap gap-2">
                <button v-for="theme in themes" :key="theme.id" type="button"
                  @click="selectedThemeId = theme.id"
                  :class="[
                    'flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer',
                    selectedThemeId === theme.id ? 'border-gray-900 bg-gray-100 shadow-sm' : 'border-gray-200 bg-white hover:bg-gray-50'
                  ]">
                  <span class="w-3.5 h-3.5 rounded-full border border-black/10" :style="{ backgroundColor: theme.gradStart }"></span>
                  <span class="w-3.5 h-3.5 rounded-full -ml-3 border border-white" :style="{ backgroundColor: theme.footerBg }"></span>
                  <span>{{ theme.name }}</span>
                </button>
              </div>
            </div>
            <!-- ফাইল আপলোড -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">বক্তার ছবি (PNG হলে ভালো)</label>
                <input type="file" accept="image/*" @change="uploadImage"
                  class="block w-full text-xs text-gray-500 file:mr-3 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-red-50 file:text-[#9e0000] hover:file:bg-red-100 cursor-pointer" />
              </div>
              <div class="space-y-1">
                <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Logo Photo</label>
                <input type="file" accept="image/*" @change="uploadLogo"
                  class="block w-full text-xs text-gray-500 file:mr-3 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 cursor-pointer" />
              </div>
            </div>

            <!-- ইনপুট ফিল্ডস -->
            <div class="space-y-4">
              <div>
                <div class="flex items-center justify-between">
                  <label class="block text-[11px] font-bold text-[#9e0000] uppercase">মূল লেখা / পরামর্শ</label>
                  <span class="text-[11px] text-gray-400">ফন্ট সাইজ: {{ cardData.quoteFontSize }}px</span>
                </div>
                <textarea v-model="cardData.quote" rows="5" maxlength="320"
                  placeholder="এখানে মূল লেখাটি লিখুন..."
                  class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#9e0000] outline-none transition text-sm text-gray-800 resize-y"></textarea>
                <input type="range" min="15" max="28" v-model.number="cardData.quoteFontSize"
                  class="w-full mt-1.5 accent-[#9e0000] cursor-pointer" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[11px] font-bold text-gray-700 uppercase">বক্তার নাম</label>
                  <input v-model="cardData.speakerName" type="text" maxlength="60"
                    placeholder="যেমন: অধ্যাপক ডা. শারমিন জাহান"
                    class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#9e0000] outline-none transition text-sm text-gray-800" />
                </div>

                <div>
                  <label class="block text-[11px] font-bold text-gray-700 uppercase">পদবি / পরিচয়</label>
                  <input v-model="cardData.speakerTitle" type="text" maxlength="80"
                    placeholder="যেমন: চেয়ারম্যান, এন্ডোক্রাইনোলজি বিভাগ, বিএমইউ"
                    class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#9e0000] outline-none transition text-sm text-gray-800" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[11px] font-bold text-gray-600 uppercase">তারিখ (নিচে বামে)</label>
                  <input v-model="cardData.date" type="text" maxlength="35"
                    placeholder="যেমন: ১৯ নভেম্বর, ২০২৬"
                    class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#9e0000] outline-none transition text-sm text-gray-800" />
                </div>

                <div>
                  <label class="block text-[11px] font-bold text-gray-600 uppercase">ইউটিউব হ্যান্ডেল (নিচে ডানে)</label>
                  <input v-model="cardData.website" type="text" maxlength="50"
                    placeholder="যেমন: @testolifetv"
                    class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#9e0000] outline-none transition text-sm text-gray-800" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ডান পাশ: লাইভ প্রিভিউ -->
        <div class="flex flex-col items-center w-full">
          <div
            class="mb-4 inline-block px-4 py-1 bg-white border rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest shadow-sm">
            Live Preview (1:1 Ratio)
          </div>

          <!-- Preview Wrapper with responsive scale -->
          <div ref="previewWrapper" class="w-full max-w-[500px] flex justify-center items-center overflow-hidden">
            <div class="transition-all duration-150" :style="scalerStyle">

              <!-- ডাউনলোড করার জন্য ref="captureArea" -->
              <div ref="captureArea" id="news-card"
                class="w-[500px] h-[500px] bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] overflow-hidden relative select-none"
                :style="cardTransformStyle">

                <!-- থিম অনুযায়ী কার্ভড ব্যাকগ্রাউন্ড (SVG) -->
                <svg viewBox="0 0 500 500" class="absolute inset-0 w-full h-full pointer-events-none z-0">
                  <defs>
                    <linearGradient id="crimsonGrad7" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" :stop-color="activeTheme.gradStart" />
                      <stop offset="55%" :stop-color="activeTheme.gradMid" />
                      <stop offset="100%" :stop-color="activeTheme.gradEnd" />
                    </linearGradient>
                  </defs>

                  <!-- মূল কার্ভড শেপ -->
                  <path d="M 0 0 L 500 0 L 500 368 C 430 412, 345 418, 255 385 C 165 352, 80 310, 0 278 Z"
                    fill="url(#crimsonGrad7)" />

                  <!-- ওপরের হালকা ওয়েভ শ্যাডো -->
                  <path d="M 0 18 Q 250 38 500 12 L 500 0 L 0 0 Z" fill="#ffffff" opacity="0.06" />

                  <!-- নিচের কার্ভ বরাবর গাঢ় রিবন শ্যাডো -->
                  <path d="M 0 264 C 80 296, 165 338, 255 371 C 345 404, 430 398, 500 354 L 500 368 C 430 412, 345 418, 255 385 C 165 352, 80 310, 0 278 Z"
                    :fill="activeTheme.footerBg" opacity="0.42" />
                </svg>

                <!-- হালকা ওয়ার্ল্ড ম্যাপ ওয়াটারমার্ক (লাল অংশের ভেতর) -->
                <img :src="worldMap" alt=""
                  class="absolute top-0 left-0 w-full h-[360px] object-cover opacity-[0.07] pointer-events-none z-[1] mix-blend-screen" />

                <!-- মূল লেখা / উক্তি (উপরে ডান-অ্যালাইনড) -->
                <div class="relative z-10 pt-8 pr-8 pl-12 text-right">
                  <p class="text-white font-bold leading-[1.38] tracking-normal whitespace-pre-line break-words drop-shadow-sm"
                    :style="{ fontSize: cardData.quoteFontSize + 'px' }">
                    {{ cardData.quote }}
                  </p>
                </div>

                <!-- বক্তার নাম ও পদবি (ডান পাশে, লাল অংশের নিচের দিকে) -->
                <div class="absolute right-8 bottom-[148px] z-20 text-right max-w-[270px]">
                  <div class="w-[230px] h-[1.5px] bg-white/80 ml-auto mb-2"></div>
                  <h2 class="text-white font-bold text-[17px] leading-snug tracking-normal">
                    {{ cardData.speakerName }}
                  </h2>
                  <p class="text-white/95 font-medium text-[11.5px] leading-tight mt-0.5">
                    {{ cardData.speakerTitle }}
                  </p>
                </div>

                <!-- বক্তার ছবি (নিচে বাম পাশে) -->
                <div class="absolute bottom-[30px] left-3 w-[210px] h-[230px] z-20 flex items-end justify-start pointer-events-none">
                  <img :src="cardData.mainImage" alt="Speaker"
                    class="max-w-full max-h-full object-contain object-bottom" />
                </div>

                <!-- লোগো (নিচে ডান পাশে সাদা অংশে) -->
                <div class="absolute bottom-[44px] right-7 z-20">
                  <img :src="cardData.logo" alt="Logo" class="h-12 max-w-[165px] object-contain object-right" />
                </div>

                <!-- নিচের ফুটার বার -->
                <div class="absolute bottom-0 left-0 right-0 h-[30px] text-white px-7 flex justify-between items-center z-30"
                  :style="{ backgroundColor: activeTheme.footerBg }">
                  <span class="text-[12.5px] font-medium tracking-wide">{{ cardData.date }}</span>
                  <div class="flex items-center gap-1.5">
                    <svg class="w-[18px] h-[13px] shrink-0" viewBox="0 0 24 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="24" height="17" rx="4" fill="#FF0000" />
                      <path d="M9.6 12.1V4.9L15.8 8.5L9.6 12.1Z" fill="#FFFFFF" />
                    </svg>
                    <span class="text-[12.5px] font-medium tracking-wide">{{ cardData.website }}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <!-- ডাউনলোড বাটন -->
          <button @click="downloadImage"
            class="w-full max-w-[500px] bg-gradient-to-r from-[#2B1B59] to-[#C12684] hover:opacity-95 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-pink-200 flex items-center justify-center gap-2 transition-all active:scale-95 mt-5">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
            </svg>
            Download PNG Image
          </button>

          <p class="mt-3 text-gray-400 text-xs italic">এটি ফেসবুকের জন্য আদর্শ ১:১ সাইজ (সেরা ফলাফলের জন্য ব্যাকগ্রাউন্ড ছাড়া PNG ছবি ব্যবহার করুন)</p>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import html2canvas from 'html2canvas-pro';
import defaultLogo from '../../../../assets/logo.png';
import defaultPhoto from '../../../../assets/dummy-speaker.png';
import worldMap from '../../../../assets/world-dotted-map.svg';

function getTodayBanglaDate() {
  const today = new Date();
  const day = today.getDate();
  const monthIndex = today.getMonth();
  const year = today.getFullYear();
  const banglaDigits = {'0':'০','1':'১','2':'২','3':'৩','4':'৪','5':'৫','6':'৬','7':'৭','8':'৮','9':'৯'};
  const banglaMonths = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল',
    'মে', 'জুন', 'জুলাই', 'আগস্ট',
    'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  const toBn = (num) => String(num).padStart(2, '0').split('').map(d => banglaDigits[d] || d).join('');
  const toBnYear = (num) => String(num).split('').map(d => banglaDigits[d] || d).join('');
  return `${toBn(day)} ${banglaMonths[monthIndex]}, ${toBnYear(year)}`;
}

export default {
  name: 'PhotoCardDesign7',

  data() {
    return {
      scale: 1,
      worldMap,
      selectedThemeId: 'teal-emerald',
      themes: [
        { id: 'teal-emerald', name: 'টিল-এমেরাল্ড', gradStart: '#0d9488', gradMid: '#0f766e', gradEnd: '#064e3b', footerBg: '#042f2e' },
        { id: 'royal-plum', name: 'পার্পল-ম্যাজেন্টা', gradStart: '#9d174d', gradMid: '#6b21a8', gradEnd: '#2B1B59', footerBg: '#1e1142' },
        { id: 'ocean-navy', name: 'ওশান-ব্লু', gradStart: '#0284c7', gradMid: '#1d4ed8', gradEnd: '#1e3a8a', footerBg: '#0f172a' },
        { id: 'sunset-amber', name: 'অরেঞ্জ-ব্রোঞ্জ', gradStart: '#ea580c', gradMid: '#c2410c', gradEnd: '#7c2d12', footerBg: '#431407' }
      ],
      cardData: {
        mainImage: defaultPhoto,
        logo: defaultLogo,
        quote: 'ঘাড় বা বগল কালো হয়ে\nযাওয়া এবং পেটের মধ্যভাগ স্থূল\nহয়ে গেলে বুঝবেন এগুলো ইনসুলিন\nরেজিস্টেন্সের ইঙ্গিত। এসব লক্ষণ দেখা\nগেলে ডায়াবেটিস ও প্রি-ডায়াবেটিস\nশনাক্ত করার জন্য প্রয়োজনীয়\nপরীক্ষা করানো উচিত।',
        quoteFontSize: 21,
        speakerName: 'অধ্যাপক ডা. শারমিন জাহান',
        speakerTitle: 'চেয়ারম্যান, এন্ডোক্রাইনোলজি বিভাগ, বিএমইউ',
        date: getTodayBanglaDate(),
        website: '@testolifetv'
      }
    };
  },

  computed: {
    activeTheme() {
      return this.themes.find(t => t.id === this.selectedThemeId) || this.themes[0];
    },
    scalerStyle() {
      return {
        width: `${500 * this.scale}px`,
        height: `${500 * this.scale}px`,
        position: 'relative',
      };
    },
    cardTransformStyle() {
      return {
        transform: `scale(${this.scale})`,
        transformOrigin: 'top left',
        position: 'absolute',
        top: '0',
        left: '0',
      };
    }
  },

  mounted() {
    this.cardData.date = getTodayBanglaDate();
    this.updateScale();
    window.addEventListener('resize', this.updateScale);
    if (window.ResizeObserver && this.$refs.previewWrapper) {
      this.resizeObserver = new ResizeObserver(() => {
        this.updateScale();
      });
      this.resizeObserver.observe(this.$refs.previewWrapper);
    }
  },

  beforeUnmount() {
    window.removeEventListener('resize', this.updateScale);
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  },

  methods: {
    updateScale() {
      if (!this.$refs.previewWrapper) return;
      const availableWidth = this.$refs.previewWrapper.clientWidth;
      if (availableWidth > 0 && availableWidth < 500) {
        const newScale = Math.min(1, Math.max(0.3, availableWidth / 500));
        if (Math.abs(this.scale - newScale) > 0.005) {
          this.scale = newScale;
        }
      } else if (this.scale !== 1) {
        this.scale = 1;
      }
    },

    uploadImage(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          this.cardData.mainImage = uploadEvent.target.result;
        };
        reader.readAsDataURL(file);
      }
    },

    uploadLogo(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          this.cardData.logo = uploadEvent.target.result;
        };
        reader.readAsDataURL(file);
      }
    },

    async downloadImage() {
      const area = this.$refs.captureArea;
      if (!area) return;

      const prevTransform = area.style.transform;
      const prevPosition = area.style.position;
      const prevOrigin = area.style.transformOrigin;

      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }

        area.style.transform = 'none';
        area.style.position = 'relative';

        const canvas = await html2canvas(area, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          logging: false,
          letterRendering: false,
          onclone: (clonedDoc) => {
            const clonedArea = clonedDoc.getElementById('news-card');
            if (clonedArea) {
              clonedArea.style.transform = 'none';
              clonedArea.style.position = 'relative';
              clonedArea.style.letterSpacing = 'normal';
            }
          }
        });

        const link = document.createElement('a');
        link.download = `health-quote-card-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error("Download failed:", error);
      } finally {
        area.style.transform = prevTransform;
        area.style.position = prevPosition;
        area.style.transformOrigin = prevOrigin;
      }
    }
  }
};
</script>

<style scoped>
#news-card {
  font-family: 'Hind Siliguri', sans-serif;
  letter-spacing: normal !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
