<template>
  <div class="min-h-screen bg-[#f8fafc] p-4 md:p-10 font-['Hind_Siliguri'] text-gray-800">
    <div class="max-w-6xl mx-auto">

      <!-- হেডার -->
      <div class="mb-8 border-b pb-4 flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Facebook Quote Photo Card Maker</h1>
          <p class="text-sm text-gray-500">উক্তি ও বক্তার ছবিসহ আকর্ষণীয় নিউজ ফটো কার্ড তৈরি করুন</p>
        </div>
        <router-link :to="{ name: 'dashboard' }" class="text-xs font-bold text-[#C12684] hover:text-[#2B1B59] hover:underline flex items-center gap-1">
          ← ব্যাক টু ড্যাশবোর্ড
        </router-link>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        <!-- বাম পাশ: কার্ড এডিটর -->
        <div class="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-100">
          <div class="flex items-center gap-2 mb-6">
            <span class="w-1.5 h-6 rounded-full" :style="{ backgroundColor: activeTheme.accent }"></span>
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
                  <span class="w-3.5 h-3.5 rounded-full border border-black/10" :style="{ backgroundColor: theme.primary }"></span>
                  <span class="w-3.5 h-3.5 rounded-full -ml-3 border border-white" :style="{ backgroundColor: theme.accent }"></span>
                  <span>{{ theme.name }}</span>
                </button>
              </div>
            </div>
            <!-- ফাইল আপলোড -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">বক্তার ছবি (PNG হলে ভালো)</label>
                <input type="file" accept="image/*" @change="uploadImage"
                  class="block w-full text-xs text-gray-500 file:mr-3 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-[#021d6b] hover:file:bg-blue-100 cursor-pointer" />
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
                  <label class="block text-[11px] font-bold text-gray-700 uppercase">উক্তি / মূল লেখা</label>
                  <span class="text-[11px] text-gray-400">ফন্ট সাইজ: {{ cardData.quoteFontSize }}px</span>
                </div>
                <textarea v-model="cardData.quote" rows="5" maxlength="320"
                  placeholder="এখানে উক্তিটি লিখুন..."
                  class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#021d6b] outline-none transition text-sm text-gray-800 resize-y"></textarea>
                <input type="range" min="15" max="28" v-model.number="cardData.quoteFontSize"
                  class="w-full mt-1.5 accent-[#021d6b] cursor-pointer" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[11px] font-bold text-[#155eef] uppercase">বক্তার নাম</label>
                  <input v-model="cardData.speakerName" type="text" maxlength="60"
                    placeholder="যেমন: মির্জা ফখরুল ইসলাম আলমগীর"
                    class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#155eef] outline-none transition text-sm text-gray-800" />
                </div>

                <div>
                  <label class="block text-[11px] font-bold text-red-600 uppercase">পদবি / পরিচয়</label>
                  <input v-model="cardData.speakerTitle" type="text" maxlength="60"
                    placeholder="যেমন: রাষ্ট্রপতি"
                    class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition text-sm text-gray-800" />
                </div>
              </div>

              <div>
                <label class="block text-[11px] font-bold text-red-600 uppercase">তারিখ (ডান পাশের ব্যাজ)</label>
                <input v-model="cardData.date" type="text" maxlength="30"
                  placeholder="যেমন: ২০ নভেম্বর ২০২৬"
                  class="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition text-sm text-gray-800" />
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

                <!-- ওয়ার্ল্ড ম্যাপ ওয়াটারমার্ক ব্যাকগ্রাউন্ড -->
                <img :src="worldMap" alt=""
                  class="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none z-0" />

                <!-- থিম অনুযায়ী কার্ভড ব্যাকগ্রাউন্ড (SVG) -->
                <svg viewBox="0 0 500 500" class="absolute inset-0 w-full h-full pointer-events-none z-10">
                  <defs>
                    <pattern id="blueDotsPattern" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                      <circle cx="5" cy="5" r="3" :fill="activeTheme.dotColor" opacity="0.55" />
                    </pattern>
                    <clipPath id="navyCurveClip">
                      <path d="M 288 0 C 375 105, 448 195, 444 308 C 440 392, 245 438, 0 462 L 0 500 L 500 500 L 500 0 Z" />
                    </clipPath>
                  </defs>

                  <!-- মূল কার্ভড ব্যাকগ্রাউন্ড -->
                  <path d="M 288 0 C 375 105, 448 195, 444 308 C 440 392, 245 438, 0 462 L 0 500 L 500 500 L 500 0 Z"
                    :fill="activeTheme.primary" />

                  <!-- ব্যাকগ্রাউন্ডের ভেতর ডট প্যাটার্ন -->
                  <rect x="0" y="0" width="500" height="500" fill="url(#blueDotsPattern)" clip-path="url(#navyCurveClip)" />

                  <!-- অ্যাক্সেন্ট বাঁকানো বর্ডার -->
                  <path d="M 288 0 C 375 105, 448 195, 444 308 C 440 392, 245 438, 0 462"
                    fill="none" :stroke="activeTheme.accent" stroke-width="9" stroke-linecap="round" />
                </svg>

                <!-- টপ-লেফট লোগো -->
                <div class="absolute top-6 left-7 z-20">
                  <img :src="cardData.logo" alt="Logo" class="h-12 max-w-[160px] object-contain object-left" />
                </div>

                <!-- টপ-রাইট তারিখের ব্যাজ -->
                <div class="absolute top-6 right-7 z-20">
                  <div class="relative">
                    <!-- নিচের সাদা আউটলাইন অ্যাক্সেন্ট -->
                    <div class="absolute top-[3px] left-[4px] w-full h-full border-r border-b border-white/70 rounded-sm pointer-events-none"
                      style="transform: skewX(-18deg);"></div>
                    <div class="text-white px-5 py-1.5 shadow-md rounded-sm"
                      :style="{ backgroundColor: activeTheme.accent, transform: 'skewX(-18deg)' }">
                      <span class="block text-[15px] font-bold tracking-wide whitespace-nowrap"
                        style="transform: skewX(18deg);">
                        {{ cardData.date }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- মূল উক্তি -->
                <div class="relative z-20 pt-[88px] pl-7 pr-[125px]">
                  <p class="text-[#111827] font-bold leading-[1.38] tracking-normal whitespace-pre-line break-words"
                    :style="{ fontSize: cardData.quoteFontSize + 'px' }">
                    {{ cardData.quote }}
                  </p>
                </div>

                <!-- বক্তার নাম ও পদবি -->
                <div class="absolute bottom-[68px] left-7 z-20 max-w-[260px]">
                  <h2 class="font-extrabold text-[20px] leading-snug tracking-normal"
                    :style="{ color: activeTheme.nameColor }">
                    {{ cardData.speakerName }}
                  </h2>
                  <p class="font-bold text-[13px] leading-tight mt-0.5"
                    :style="{ color: activeTheme.titleColor }">
                    {{ cardData.speakerTitle }}
                  </p>
                </div>

                <!-- বক্তার ছবি (নিচে ডান পাশে) -->
                <div class="absolute bottom-0 right-1 w-[210px] h-[235px] z-20 flex items-end justify-end pointer-events-none">
                  <img :src="cardData.mainImage" alt="Speaker"
                    class="max-w-full max-h-full object-contain object-bottom" />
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
  return `${toBn(day)} ${banglaMonths[monthIndex]} ${toBnYear(year)}`;
}

export default {
  name: 'PhotoCardDesign6',

  data() {
    return {
      scale: 1,
      worldMap,
      selectedThemeId: 'royal-magenta',
      themes: [
        { id: 'royal-magenta', name: 'পার্পল-পিংক', primary: '#2B1B59', accent: '#C12684', dotColor: '#5b3fa8', nameColor: '#2B1B59', titleColor: '#C12684' },
        { id: 'emerald-gold', name: 'এমেরাল্ড-অরেঞ্জ', primary: '#064e3b', accent: '#ea580c', dotColor: '#059669', nameColor: '#065f46', titleColor: '#ea580c' },
        { id: 'teal-coral', name: 'টিল-কোরাল', primary: '#0f766e', accent: '#e11d48', dotColor: '#14b8a6', nameColor: '#0f766e', titleColor: '#e11d48' },
        { id: 'slate-amber', name: 'স্লেট-অ্যাম্বার', primary: '#1e293b', accent: '#d97706', dotColor: '#475569', nameColor: '#1e293b', titleColor: '#d97706' }
      ],
      cardData: {
        mainImage: defaultPhoto,
        logo: defaultLogo,
        quote: '“অনেক চিকিৎসক পড়াশোনা শেষ করে গ্রামে যেতে আগ্রহী হন না। কেউ কেউ সেখানে যোগ দিলেও অল্প সময়ের মধ্যে প্রশিক্ষণ কিংবা অন্য কাজের অজুহাতে চলে যান। এ ধরনের প্রবণতা থেকে বেরিয়ে এসে মানুষের সেবায় আত্মনিয়োগ করতে হবে।”',
        quoteFontSize: 20,
        speakerName: 'মির্জা ফখরুল ইসলাম আলমগীর',
        speakerTitle: 'রাষ্ট্রপতি',
        date: getTodayBanglaDate()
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
        link.download = `quote-card-${Date.now()}.png`;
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
