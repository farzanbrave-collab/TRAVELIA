<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'
import TripCard from '../components/TripCard.vue'
import Skeleton from '../components/Skeleton.vue'
import Icon from '../components/Icon.vue'
const emit = defineEmits(['auth'])
const trips = ref([]), loading = ref(true), error = ref('')
const search = ref(''), category = ref('همه'), maxPrice = ref(100000000), sort = ref('recommended')
const counters = ref({ trips:0, travelers:0, satisfaction:0 })
const target = { trips: 28, travelers: 1280, satisfaction: 98 }
function animateCounters() {
  const start = performance.now(), duration = 1550
  function frame(now) {
    const t = Math.min((now-start)/duration,1), eased = 1-Math.pow(1-t,3)
    counters.value = { trips:Math.round(target.trips*eased), travelers:Math.round(target.travelers*eased), satisfaction:Math.round(target.satisfaction*eased) }
    if(t<1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
const filtered = computed(() => {
  let list = trips.value.filter(t => (category.value==='همه'||t.category===category.value) && `${t.city} ${t.country} ${t.title}`.toLowerCase().includes(search.value.toLowerCase()) && Number(t.price)<=maxPrice.value)
  if(sort.value==='cheap') list.sort((a,b)=>a.price-b.price)
  if(sort.value==='expensive') list.sort((a,b)=>b.price-a.price)
  return list
})
onMounted(async()=>{
  animateCounters()
  try { const data=await api('/trips'); trips.value=data.trips }
  catch(e){ error.value=e.message }
  finally { loading.value=false }
})
</script>
<template>
<main>
<section class="hero-pro">
  <div class="hero-backdrop"></div><div class="hero-content container-xl">
    <div class="hero-copy"><span class="eyebrow"><i></i> سفر، با برنامه‌ریزی مطمئن</span><h1>جهان را از<br><em>زاویه‌ای تازه</em> ببین.</h1>
      <p>مقصدت را انتخاب کن، جزئیات را بررسی کن و برای تجربه‌ای تازه آماده شو. از اولین جستجو تا برنامه‌ریزی سفر همراهت هستیم.</p>
      <a href="#trips" class="btn-gold">مشاهده تورها <Icon name="arrow" :size="17"/></a>
      <div class="hero-trust"><span><Icon name="shield" :size="17"/> پشتیبانی سفر</span><span><Icon name="star" :size="17"/> انتخاب‌های منتخب</span></div>
    </div>
    <div class="plane-scene" aria-label="تصویرسازی هواپیمای مسافربری سه‌بعدی">

<div class="plane-scene" aria-label="هواپیمای مسافربری">
  <svg class="airplane-3d airplane-2d"
       viewBox="0 0 760 300"
       role="img"
       aria-label="هواپیمای مسافربری سفید">

    <defs>
      <linearGradient id="planeBody" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ffffff"/>
        <stop offset=".65" stop-color="#dce6eb"/>
        <stop offset="1" stop-color="#a9bbc5"/>
      </linearGradient>
      <linearGradient id="planeWing" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#eaf1f4"/>
        <stop offset="1" stop-color="#829aa8"/>
      </linearGradient>
    </defs>

    <!-- سایه -->
    <ellipse cx="380" cy="240" rx="285" ry="13"
             fill="#000" opacity=".17"/>

    <!-- بال عقب -->
    <path d="M330 145 L445 65 L485 65 L415 157 Z"
          fill="url(#planeWing)" stroke="#c6d4db" stroke-width="2"/>

    <!-- دم افقی -->
    <path d="M590 145 L655 105 L700 108 L660 159 Z"
          fill="url(#planeWing)" stroke="#c6d4db" stroke-width="2"/>

    <!-- دم عمودی -->
    <path d="M620 143 L650 55 L685 55 L675 153 Z"
          fill="#dce7ec" stroke="#c6d4db" stroke-width="2"/>

    <!-- بال اصلی -->
    <path d="M330 159 L445 230 L495 230 L420 151 Z"
          fill="url(#planeWing)" stroke="#c6d4db" stroke-width="2"/>

    <!-- بدنه -->
    <path d="M65 148
             Q82 119 125 116
             L625 116
             Q675 116 700 145
             Q715 159 700 173
             Q675 195 625 195
             L125 195
             Q80 193 65 166
             Q59 157 65 148 Z"
          fill="url(#planeBody)" stroke="#ffffff" stroke-width="3"/>

    <!-- کابین خلبان -->
    <path d="M76 146 Q94 123 125 123
             L151 123 L137 151 L78 158 Z"
          fill="#23445a"/>

    <!-- خط طلایی -->
    <path d="M150 128 L650 128"
          stroke="#c9a66b" stroke-width="4"/>

    <!-- پنجره‌ها -->
    <g fill="#29485e">
      <rect x="170" y="139" width="14" height="7" rx="3"/>
      <rect x="198" y="139" width="14" height="7" rx="3"/>
      <rect x="226" y="139" width="14" height="7" rx="3"/>
      <rect x="254" y="139" width="14" height="7" rx="3"/>
      <rect x="282" y="139" width="14" height="7" rx="3"/>
      <rect x="310" y="139" width="14" height="7" rx="3"/>
      <rect x="338" y="139" width="14" height="7" rx="3"/>
      <rect x="366" y="139" width="14" height="7" rx="3"/>
      <rect x="394" y="139" width="14" height="7" rx="3"/>
      <rect x="422" y="139" width="14" height="7" rx="3"/>
      <rect x="450" y="139" width="14" height="7" rx="3"/>
      <rect x="478" y="139" width="14" height="7" rx="3"/>
      <rect x="506" y="139" width="14" height="7" rx="3"/>
      <rect x="534" y="139" width="14" height="7" rx="3"/>
      <rect x="562" y="139" width="14" height="7" rx="3"/>
    </g>

    <!-- موتور -->
    <path d="M340 185 Q350 170 370 173
             L405 184 Q417 189 410 205
             L398 221 Q390 229 375 220
             L345 204 Q334 197 340 185 Z"
          fill="#879eaa" stroke="#dce7ec" stroke-width="2"/>
    <ellipse cx="402" cy="193" rx="7" ry="12" fill="#294356"/>

    <!-- جزئیات بدنه -->
    <path d="M140 182 L640 182"
          stroke="#9eb1bb" stroke-width="2" opacity=".5"/>
  </svg>
</div>

    </div>
  </div>
  <div class="hero-bottom container-xl"><div class="hero-stat"><strong>{{ counters.trips.toLocaleString('fa-IR') }}+</strong><span>تور و تجربه سفر</span></div><div class="hero-stat"><strong>{{ counters.travelers.toLocaleString('fa-IR') }}+</strong><span>مسافر برنامه‌ریزی‌شده</span></div><div class="hero-stat"><strong>{{ counters.satisfaction.toLocaleString('fa-IR') }}٪</strong><span>رضایت هدف‌گذاری‌شده</span></div><div class="hero-stat-note">آمار نمایشی نسخه MVP</div></div>
</section>

<section id="trips" class="container-xl trips-area">
  <div class="section-title-row"><div><span class="eyebrow">انتخاب مقصد</span><h2>سفر بعدی‌ات <em>کجاست؟</em></h2><p>تورهای منتخب را مقایسه کن و جزئیات هر سفر را ببین.</p></div><RouterLink to="/about" class="text-link">راهنمای استفاده <Icon name="arrow" :size="16"/></RouterLink></div>
  <div class="search-panel">
    <label class="search-box"><Icon name="search"/><input v-model="search" placeholder="مقصد، کشور یا عنوان تور..." aria-label="جستجوی مقصد"></label>
    <select v-model="category" aria-label="نوع سفر"><option>همه</option><option>داخلی</option><option>خارجی</option></select>
    <select v-model="sort" aria-label="مرتب‌سازی"><option value="recommended">مرتب‌سازی: پیشنهادی</option><option value="cheap">ارزان‌ترین</option><option value="expensive">گران‌ترین</option></select>
    <select v-model.number="maxPrice" aria-label="حداکثر قیمت"><option :value="100000000">همه قیمت‌ها</option><option :value="15000000">تا ۱۵ میلیون</option><option :value="30000000">تا ۳۰ میلیون</option><option :value="50000000">تا ۵۰ میلیون</option></select>
  </div>
  <div v-if="error" class="alert alert-warning">{{ error }} — سرور را اجرا کن و صفحه را تازه‌سازی کن.</div>
  <div class="row g-4" v-if="loading"><div class="col-md-6 col-lg-4" v-for="n in 6" :key="n"><Skeleton/></div></div>
  <div v-else class="row g-4">
    <div class="col-md-6 col-lg-4" v-for="trip in filtered" :key="trip.id"><TripCard :trip="trip"/></div>
    <div v-if="!filtered.length" class="empty-result">موردی پیدا نشد. فیلترها را تغییر بده.</div>
  </div>
</section>

<section class="why-section"><div class="container-xl why-grid"><div><span class="eyebrow">همراه مطمئن سفر</span><h2>از انتخاب مقصد<br>تا لحظه حرکت.</h2><p>اطلاعات روشن، جزئیات قابل مقایسه و ثبت درخواست ساده؛ همه‌چیز برای تصمیم‌گیری آگاهانه در یک مسیر.</p><RouterLink to="/about" class="btn-outline-light">بیشتر درباره تراولیا <Icon name="arrow" :size="16"/></RouterLink></div><div class="why-items"><article><b>01</b><div><h3>جزئیات شفاف</h3><p>مدت سفر، خدمات، قیمت پایه و برنامه پیشنهادی هر تور را بررسی کن.</p></div></article><article><b>02</b><div><h3>درخواست آسان</h3><p>پس از ورود به حساب، درخواست سفر را ثبت و در پنل خود پیگیری کن.</p></div></article><article><b>03</b><div><h3>نظر مسافران</h3><p>تجربه‌های دیگران را بخوان و پس از سفر امتیاز و دیدگاهت را ثبت کن.</p></div></article></div></div></section>

<section class="container-xl blog-teaser"><div class="section-title-row"><div><span class="eyebrow">مجله سفر</span><h2>قبل از حرکت، <em>بخوان.</em></h2></div><RouterLink to="/blog" class="text-link">همه مقاله‌ها <Icon name="arrow" :size="16"/></RouterLink></div><div class="blog-teaser-card"><div class="blog-teaser-art"><Icon name="plane" :size="54"/></div><div><span class="eyebrow">راهنمای سفر</span><h3>چطور برای یک سفر بهتر برنامه‌ریزی کنیم؟</h3><p>از انتخاب زمان مناسب تا بررسی خدمات تور، نکاتی که پیش از رزرو بهتر است بدانید.</p><RouterLink to="/blog" class="text-link">مطالعه در مجله <Icon name="arrow" :size="16"/></RouterLink></div></div></section>
</main>
</template>
