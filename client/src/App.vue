<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterView } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import AuthModal from './components/AuthModal.vue'
const authOpen = ref(false)
const loading = ref(true)
let timer
onMounted(() => { timer = setTimeout(() => loading.value = false, 550) })
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div v-if="loading" class="app-loader"><div class="loader-brand"><img src="/brand.svg" alt="" />TRAVELIA<span>.</span></div><div class="loader-track"><i></i></div><small>در حال آماده‌سازی تجربه سفر...</small></div>
  <template v-else>
    <SiteHeader @auth="authOpen=true"/>
    <RouterView @auth="authOpen=true"/>
    <footer class="site-footer">
      <div class="container-xl footer-grid">
        <div><RouterLink to="/" class="brand footer-brand"><img class="brand-logo" src="/brand.svg" alt="TRAVELIA logo"/><span>TRAVELIA<small>JOURNEYS MADE BEAUTIFUL</small></span></RouterLink><p>سفر بعدی‌ات را با اطمینان برنامه‌ریزی کن؛ از الهام گرفتن تا ثبت درخواست رزرو، همراه تو هستیم.</p></div>
        <div><h6>دسترسی سریع</h6><RouterLink to="/">صفحه اصلی</RouterLink><RouterLink to="/blog">مجله سفر</RouterLink><RouterLink to="/about">درباره ما</RouterLink></div>
        <div><h6>ارتباط با ما</h6><span>تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۱۲۳ (نشانی نمایشی)</span><a href="tel:02100000000">۰۲۱-۰۰۰۰۰۰۰۰</a><a href="mailto:hello@travelia.local">hello@travelia.local</a></div>
      </div>
      <div class="container-xl footer-bottom">© ۲۰۲۶ TRAVELIA · این نسخه یک نمونه اولیه نمایشی است.</div>
    </footer>
    <AuthModal v-if="authOpen" @close="authOpen=false" @done="authOpen=false"/>
  </template>
</template>
