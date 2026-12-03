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
<linearGradient id="jetBody" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#dce7ec"/><stop offset=".78" stop-color="#9eb1bc"/><stop offset="1" stop-color="#f8fbfc"/></linearGradient>
<linearGradient id="jetWing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f7fbfc"/><stop offset=".55" stop-color="#b7c8d0"/><stop offset="1" stop-color="#607b8c"/></linearGradient>
<linearGradient id="jetEngine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eff5f7"/><stop offset=".5" stop-color="#718b9a"/><stop offset="1" stop-color="#263e50"/></linearGradient>
<linearGradient id="jetGold" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8f7043"/><stop offset=".5" stop-color="#e0c48e"/><stop offset="1" stop-color="#9a7541"/></linearGradient>
<filter id="jetShadow" x="-30%" y="-40%" width="160%" height="190%"><feGaussianBlur stdDeviation="13"/></filter>
</defs>
<ellipse cx="388" cy="350" rx="250" ry="23" fill="#000" opacity=".24" filter="url(#jetShadow)"/>
<g transform="translate(8 0) rotate(-8 380 215)">
<path d="M337 205 492 48 551 53 466 211 548 371 497 381 365 254Z" fill="url(#jetWing)" stroke="#f5f8f9" stroke-width="2"/>
<path d="M125 205 237 160 301 171 226 220 305 267 241 278 126 244Z" fill="url(#jetWing)" stroke="#d9e4e9" stroke-width="2"/>
<path d="M105 213 167 193 204 151 241 153 218 203 260 207 260 229 211 236 235 284 198 284 166 245 108 237Z" fill="url(#jetWing)" stroke="#d9e4e9" stroke-width="2"/>
<path d="M382 244 431 237 Q451 237 461 253 L472 281 Q474 296 457 302 L420 311 Q402 312 394 296Z" fill="url(#jetEngine)" stroke="#dce6eb" stroke-width="2"/>
<ellipse cx="453" cy="270" rx="13" ry="24" transform="rotate(-18 453 270)" fill="#243e50"/><ellipse cx="454" cy="270" rx="6" ry="16" transform="rotate(-18 454 270)" fill="#9fb2bc"/>
<path d="M305 251 352 244 Q371 245 380 261 L391 287 Q392 301 376 307 L340 316 Q320 316 312 300Z" fill="url(#jetEngine)" stroke="#dce6eb" stroke-width="2"/>
<ellipse cx="374" cy="278" rx="12" ry="23" transform="rotate(-18 374 278)" fill="#243e50"/><ellipse cx="375" cy="278" rx="5" ry="15" transform="rotate(-18 375 278)" fill="#9fb2bc"/>
<path d="M80 222 Q91 197 135 191 L635 166 Q674 165 700 185 Q720 200 700 218 Q680 237 637 240 L136 269 Q94 270 80 247 Q73 235 80 222Z" fill="url(#jetBody)" stroke="#fff" stroke-width="3"/>
<path d="M634 167 Q685 165 704 187 Q718 204 700 220 Q681 237 637 240 L614 241 Q660 214 634 167Z" fill="#c0d0d8"/>
<path d="M103 214 Q113 202 139 199 L178 197 167 221 105 228Z" fill="#1e3b50"/>
<path d="M176 199 623 177" stroke="url(#jetGold)" stroke-width="5"/><path d="M175 208 616 187" stroke="#fff" stroke-width="2" opacity=".8"/>
<g fill="#28465b"><rect x="199" y="202" width="13" height="5" rx="2"/><rect x="226" y="201" width="13" height="5" rx="2"/><rect x="253" y="200" width="13" height="5" rx="2"/><rect x="280" y="199" width="13" height="5" rx="2"/><rect x="307" y="198" width="13" height="5" rx="2"/><rect x="334" y="197" width="13" height="5" rx="2"/><rect x="361" y="196" width="13" height="5" rx="2"/><rect x="388" y="195" width="13" height="5" rx="2"/><rect x="415" y="194" width="13" height="5" rx="2"/><rect x="442" y="193" width="13" height="5" rx="2"/><rect x="469" y="192" width="13" height="5" rx="2"/><rect x="496" y="191" width="13" height="5" rx="2"/><rect x="523" y="190" width="13" height="5" rx="2"/><rect x="550" y="189" width="13" height="5" rx="2"/><rect x="577" y="188" width="13" height="5" rx="2"/></g>
<path d="M145 255 614 230" stroke="#718b9a" stroke-width="2" opacity=".45"/><path d="M82 237 111 235 124 251 96 255Z" fill="url(#jetGold)"/>
</g></svg>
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
