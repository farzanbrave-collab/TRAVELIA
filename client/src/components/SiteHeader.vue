<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import Icon from './Icon.vue'
const emit = defineEmits(['auth'])
const auth = useAuthStore()
const menuOpen = ref(false)
</script>
<template>
<header class="site-header">
  <div class="container-xl header-inner">
    <RouterLink to="/" class="brand"><img class="brand-logo" src="/brand.svg" alt="TRAVELIA logo"/><span>TRAVELIA<small>JOURNEYS MADE BEAUTIFUL</small></span></RouterLink>
    <button class="mobile-menu" @click="menuOpen = !menuOpen" aria-label="باز کردن منو"><Icon :name="menuOpen ? 'close' : 'menu'"/></button>
    <nav :class="{ 'nav-open': menuOpen }">
      <RouterLink @click="menuOpen=false" to="/">خانه</RouterLink>
      <a @click="menuOpen=false" href="/#trips">تورهای سفر</a>
      <RouterLink @click="menuOpen=false" to="/blog">مجله سفر</RouterLink>
      <RouterLink @click="menuOpen=false" to="/about">درباره ما</RouterLink>
    </nav>
    <div class="header-actions">
      <RouterLink v-if="auth.user?.role === 'admin'" to="/admin" class="admin-shortcut">مدیریت</RouterLink>
      <RouterLink v-if="auth.user && auth.user.role !== 'admin'" to="/account" class="account-shortcut">حساب کاربری</RouterLink>
      <span v-if="auth.user" class="user-chip">{{ auth.user.name }}</span>
      <button v-if="auth.user" class="btn btn-outline-dark btn-sm rounded-0" @click="auth.logout()">خروج</button>
      <button v-else class="btn btn-dark btn-sm rounded-0 px-3" @click="emit('auth')">ورود / ثبت‌نام</button>
    </div>
  </div>
</header>
</template>
