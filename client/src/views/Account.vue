<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'
import { useAuthStore } from '../stores/auth'
const emit = defineEmits(['auth'])
const auth = useAuthStore()
const profile = ref(null), bookings = ref([]), loading = ref(true), error = ref(''), refreshing = ref(false)
const totalGuests = computed(() => bookings.value.reduce((sum, item) => sum + Number(item.guests || 0), 0))
const dateText = value => value ? new Date(value).toLocaleDateString('fa-IR') : '—'
const statusClass = status => status === 'رد شده' ? 'status-rejected' : status === 'تأیید اولیه' ? 'status-approved' : 'status-pending'
async function load() {
  loading.value = true; refreshing.value = true; error.value = ''
  const results = await Promise.allSettled([api('/me'), api('/me/bookings')])
  if (results[0].status === 'fulfilled') profile.value = results[0].value.user || null
  if (results[1].status === 'fulfilled') bookings.value = Array.isArray(results[1].value.bookings) ? results[1].value.bookings : []
  const failed = results.filter(x => x.status === 'rejected')
  if (failed.length) error.value = failed.map(x => x.reason?.message || 'خطا در دریافت اطلاعات').join(' | ')
  loading.value = false; refreshing.value = false
}
onMounted(() => { if (auth.token) load(); else loading.value = false })
</script>
<template>
<main class="container-xl account-page">
  <section v-if="!auth.user" class="account-empty">
    <span class="eyebrow">TRAVELIA ACCOUNT</span><h1>پنل کاربری</h1>
    <p>برای مشاهده اطلاعات حساب و پیگیری درخواست‌های رزرو، ابتدا وارد حساب خودت شو.</p>
    <button class="btn btn-dark rounded-0" @click="emit('auth')">ورود / ثبت‌نام</button>
  </section>
  <template v-else>
    <div class="account-heading"><div><span class="eyebrow">YOUR TRAVEL SPACE</span><h1>پنل کاربری</h1><p>سلام {{ auth.user.name }}، از اینجا می‌توانی درخواست‌های سفرت را پیگیری کنی.</p></div><button class="btn btn-outline-dark btn-sm rounded-0" @click="load" :disabled="refreshing">{{ refreshing ? 'در حال دریافت...' : 'به‌روزرسانی' }}</button></div>
    <div v-if="loading" class="account-loading">در حال دریافت اطلاعات حساب...</div>
    <div v-else>
      <div v-if="error" class="alert alert-warning">{{ error }}</div>
      <section v-if="profile" class="account-profile">
        <div class="account-profile-icon">{{ (profile.name || 'ک').slice(0,1) }}</div>
        <div><small>اطلاعات حساب</small><h2>{{ profile.name }}</h2><p>{{ profile.email }}</p></div>
        <span class="account-role">کاربر تراولیا</span>
      </section>
      <div class="account-stats">
        <article><small>کل درخواست‌ها</small><strong>{{ bookings.length.toLocaleString('fa-IR') }}</strong></article>
        <article><small>مسافران ثبت‌شده</small><strong>{{ totalGuests.toLocaleString('fa-IR') }}</strong></article>
        <article><small>در انتظار بررسی</small><strong>{{ bookings.filter(b => b.status === 'در انتظار بررسی').length.toLocaleString('fa-IR') }}</strong></article>
      </div>
      <section class="account-orders">
        <div class="account-section-title"><div><span class="eyebrow">BOOKING HISTORY</span><h2>سفارش‌ها و درخواست‌های من</h2></div></div>
        <div v-if="!bookings.length" class="account-no-orders"><h3>هنوز درخواستی ثبت نکرده‌ای</h3><p>با انتخاب یکی از تورها، درخواست رزروت را ثبت کن تا اینجا قابل پیگیری باشد.</p><RouterLink to="/" class="btn btn-dark rounded-0">مشاهده تورها</RouterLink></div>
        <div v-else class="account-order-list">
          <article v-for="(b,index) in bookings" :key="b.id" class="account-order">
            <div class="account-order-top"><div><small>درخواست شماره {{ (bookings.length-index).toLocaleString('fa-IR') }}</small><h3>{{ b.tripTitle }}</h3><p>{{ b.tripCountry }} <span v-if="b.tripCountry">·</span> ثبت {{ dateText(b.createdAt) }}</p></div><span class="order-status" :class="statusClass(b.status)">{{ b.status }}</span></div>
            <div class="account-order-details">
              <div><small>تاریخ سفر</small><strong>{{ b.date || '—' }}</strong></div>
              <div><small>تعداد مسافران</small><strong>{{ Number(b.guests).toLocaleString('fa-IR') }} نفر</strong></div>
              <div><small>شماره تماس</small><strong>{{ b.phone }}</strong></div>
              <div><small>قیمت فعلی هر نفر</small><strong>{{ b.price == null ? '—' : Number(b.price).toLocaleString('fa-IR') + ' تومان' }}</strong></div>
            </div>
            <p class="account-order-note">این مورد درخواست رزرو است؛ وضعیت نهایی را پس از بررسی تیم تراولیا همین‌جا مشاهده می‌کنی.</p>
          </article>
        </div>
      </section>
    </div>
  </template>
</main>
</template>
