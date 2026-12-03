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
      <div class="plane-orbit orbit-one"></div><div class="plane-orbit orbit-two"></div>
      <svg class="airplane-3d" viewBox="0 0 760 430" role="img" aria-label="هواپیمای مسافربری">
        <defs>
          <linearGradient id="fuselage" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".42" stop-color="#dce8ee"/><stop offset=".7" stop-color="#8299a8"/><stop offset="1" stop-color="#f8fbfc"/></linearGradient>
          <linearGradient id="wing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eaf3f7"/><stop offset=".55" stop-color="#7891a1"/><stop offset="1" stop-color="#263e50"/></linearGradient>
          <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d6b77d"/><stop offset="1" stop-color="#9a7541"/></linearGradient>
          <filter id="planeShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="13"/></filter>
        </defs>
        <ellipse cx="390" cy="340" rx="245" ry="25" fill="#000" opacity=".22" filter="url(#planeShadow)"/>
        <g transform="translate(22 2) rotate(-8 380 210)">
          <path d="M92 235 354 183 568 32 621 44 490 173 671 143 706 165 491 230 659 287 641 309 431 259 278 346 232 334 334 246 100 265Z" fill="url(#wing)" stroke="#d9e4e9" stroke-width="2"/>
          <path d="M95 220 166 206 234 125 270 130 229 206 332 185 398 190 288 229 185 259 96 246Z" fill="url(#wing)" stroke="#c7d7df" stroke-width="2"/>
          <path d="M67 224 Q86 207 127 203 L613 175 Q662 174 698 195 Q714 205 696 218 Q681 231 635 237 L130 271 Q81 274 64 253 Q55 239 67 224Z" fill="url(#fuselage)" stroke="#fff" stroke-width="3"/>
          <path d="M630 177 Q688 176 704 197 Q713 210 694 222 Q678 233 635 237 L617 238 Q658 213 630 177Z" fill="#b9cbd4"/>
          <path d="M84 226 Q91 216 122 213 L176 209 165 265 126 269 Q88 270 72 253Z" fill="#b5c9d4"/>
          <path d="M101 225 160 219 153 240 96 247Z" fill="#203b50"/>
          <path d="M176 211 596 184" stroke="#c6a66b" stroke-width="5"/>
          <path d="M178 225 585 199" stroke="#8097a4" stroke-width="1.5" opacity=".6"/>
          <g fill="#355268"><path d="M203 216l18-1-2 8-18 1zM239 214l18-1-2 8-18 1zM275 212l18-1-2 8-18 1zM311 210l18-1-2 8-18 1zM347 208l18-1-2 8-18 1zM383 206l18-1-2 8-18 1zM419 204l18-1-2 8-18 1zM455 202l18-1-2 8-18 1zM491 200l18-1-2 8-18 1zM527 198l18-1-2 8-18 1z"/></g>
          <path d="M282 251 379 245 444 274 438 289 366 278 293 268Z" fill="#b7c8d0" stroke="#eaf1f4" stroke-width="2"/>
          <path d="M356 242 408 238 432 263 427 275 388 269Z" fill="#263e50"/>
          <path d="M467 239 509 237 534 258 529 270 492 263Z" fill="#263e50"/>
          <path d="M222 259 252 257 275 276 269 285 239 278Z" fill="#b9cbd4"/>
          <path d="M585 185 617 180 634 190 603 198Z" fill="#243f52"/>
          <path d="M95 250 128 248 141 259 110 265Z" fill="url(#blue)"/>
        </g>
      </svg>
      <div class="plane-caption"><span>TRAVELIA AIR EXPERIENCES</span><b>پرواز به سوی تجربه‌های تازه</b></div>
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
