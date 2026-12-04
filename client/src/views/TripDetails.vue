<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api'
import { useAuthStore } from '../stores/auth'
const route=useRoute(), auth=useAuthStore()
const trip=ref(null), reviews=ref([]), loading=ref(true), error=ref(''), showBooking=ref(false)
const booking=ref({date:'',guests:1,phone:''}), review=ref({rating:5,comment:''}), message=ref(''), bookingBusy=ref(false), reviewBusy=ref(false)
async function load(){
 try { const d=await api(`/trips/${route.params.id}`);trip.value=d.trip;reviews.value=d.reviews }
 catch(e){error.value=e.message} finally{loading.value=false}
}
async function reserve(){
 if(bookingBusy.value)return
 bookingBusy.value=true
 try {await api('/bookings',{method:'POST',body:JSON.stringify({tripId:trip.value.id,...booking.value})});message.value='درخواست رزرو ثبت شد. از پنل کاربری قابل پیگیری است.';showBooking.value=false}
 catch(e){message.value=e.message} finally {bookingBusy.value=false}
}
async function sendReview(){
 if(reviewBusy.value)return
 reviewBusy.value=true
 try {await api(`/trips/${trip.value.id}/reviews`,{method:'POST',body:JSON.stringify(review.value)});message.value='نظر شما ثبت شد.';review.value.comment='';await load()}
 catch(e){message.value=e.message}
}
onMounted(load)
</script>
<template>
<main class="container-xl detail-page">
  <div v-if="loading" class="detail-loading">در حال دریافت اطلاعات سفر...</div>
  <div v-else-if="error" class="alert alert-warning mt-5">{{ error }}</div>
  <template v-else-if="trip">
    <div class="breadcrumb-line"><RouterLink to="/">خانه</RouterLink> / <a href="/#trips">تورهای سفر</a> / {{ trip.city }}</div>
    <div class="detail-hero"><img :src="trip.image?`/uploads/${trip.image}`:`/art/${trip.artKey||'sea'}.svg`" :alt="trip.city"><div class="detail-overlay"><span class="eyebrow">{{trip.category}} · {{trip.country}}</span><h1>{{trip.title||trip.city}}</h1><p>{{trip.summary}}</p></div></div>
    <div class="row g-5 mt-2"><div class="col-lg-8">
      <section class="detail-block"><span class="eyebrow">درباره این سفر</span><h2>تجربه‌ای برای به خاطر سپردن</h2><p>{{trip.description}}</p></section>
      <section class="detail-block"><span class="eyebrow">برنامه سفر</span><h2>در طول سفر چه خواهی دید؟</h2><div class="itinerary"><div v-for="(item,i) in trip.itinerary" :key="i"><b>{{String(i+1).padStart(2,'0')}}</b><span>{{item}}</span></div></div></section>
      <section class="detail-block"><span class="eyebrow">خدمات تور</span><h2>چه چیزهایی شامل می‌شود؟</h2><div class="service-tags"><span v-for="s in trip.services" :key="s">{{s}}</span></div></section>
      <section class="detail-block reviews"><span class="eyebrow">تجربه مسافران</span><h2>نظر کاربران <small>({{reviews.length}})</small></h2>
        <div v-if="reviews.length" class="review-list"><article v-for="r in reviews" :key="r.id"><div class="review-head"><strong>{{r.userName}}</strong><span>★ {{r.rating}} از ۵</span></div><p>{{r.comment}}</p><div v-if="r.adminReply" class="admin-review-reply"><strong>پاسخ تراولیا</strong><p>{{r.adminReply}}</p></div></article></div><p v-else class="muted">هنوز نظری برای این سفر ثبت نشده است.</p>
        <form v-if="auth.user" class="review-form" @submit.prevent="sendReview"><h3>نظر خودت را ثبت کن</h3><label>امتیاز <select v-model.number="review.rating"><option v-for="n in 5" :value="n">{{n}} از ۵</option></select></label><textarea v-model="review.comment" required minlength="5" placeholder="تجربه‌ات از این سفر را بنویس..."></textarea><button class="btn btn-dark rounded-0" :disabled="reviewBusy">{{reviewBusy?'در حال ثبت...':'ثبت نظر'}}</button></form>
        <p v-else class="muted">برای ثبت نظر ابتدا وارد حساب کاربری شو.</p>
      </section>
    </div><aside class="col-lg-4"><div class="booking-box"><span class="eyebrow">هزینه سفر</span><small>شروع قیمت هر نفر</small><strong>{{Number(trip.price).toLocaleString('fa-IR')}} <small>تومان</small></strong><div class="booking-fact">مدت سفر <b>{{trip.days}}</b></div><div class="booking-fact">مقصد <b>{{trip.city}}، {{trip.country}}</b></div><button class="btn btn-gold w-100 mt-3" :disabled="bookingBusy" @click="showBooking=true">درخواست رزرو <span>←</span></button><p class="muted mt-3">ثبت درخواست به معنی پرداخت یا تأیید قطعی رزرو نیست.</p></div></aside></div>
  </template>
  <div v-if="message" class="toast-message">{{message}}</div>
  <div v-if="showBooking" class="modal-backdrop-custom" @click.self="showBooking=false"><form class="auth-card" @submit.prevent="reserve"><button type="button" class="modal-x" @click="showBooking=false">×</button><span class="eyebrow">درخواست رزرو</span><h3>{{trip.city}}</h3><label>تاریخ موردنظر<input type="date" v-model="booking.date" required></label><label>تعداد مسافران<input type="number" min="1" max="12" v-model.number="booking.guests" required></label><label>شماره تماس<input v-model="booking.phone" placeholder="09..." required pattern="09[0-9]{9}"></label><button class="btn btn-dark w-100 rounded-0 mt-3" :disabled="bookingBusy">{{bookingBusy?'در حال ثبت...':'ثبت درخواست'}}</button></form></div>
</main>
</template>
