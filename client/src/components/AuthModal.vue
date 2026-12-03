<script setup>
import { ref } from 'vue'
import { api } from '../api'
import { useAuthStore } from '../stores/auth'
const emit = defineEmits(['close','done'])
const auth = useAuthStore()
const mode = ref('login'), name = ref(''), email = ref(''), password = ref(''), error = ref(''), busy = ref(false)
async function submit() {
  error.value = ''; busy.value = true
  try {
    const data = await api(`/auth/${mode.value}`, { method:'POST', body: JSON.stringify({ name:name.value, email:email.value, password:password.value }) })
    auth.setSession(data); emit('done')
  } catch(e) { error.value = e.message } finally { busy.value = false }
}
</script>
<template>
<div class="modal-backdrop-custom" @click.self="emit('close')">
  <div class="auth-card">
    <button class="modal-x" @click="emit('close')" aria-label="بستن">×</button>
    <span class="eyebrow">به تراولیا خوش آمدی</span><h3>{{ mode === 'login' ? 'ورود به حساب' : 'ساخت حساب کاربری' }}</h3>
    <div class="auth-tabs"><button :class="{active:mode==='login'}" @click="mode='login';error=''">ورود</button><button :class="{active:mode==='register'}" @click="mode='register';error=''">ثبت‌نام</button></div>
    <form @submit.prevent="submit">
      <label v-if="mode==='register'">نام و نام خانوادگی<input v-model="name" required minlength="2" autocomplete="name"></label>
      <label>ایمیل<input v-model="email" type="email" required autocomplete="email"></label>
      <label>رمز عبور<input v-model="password" type="password" required minlength="8" autocomplete="current-password"></label>
      <p v-if="error" class="error-text">{{ error }}</p>
      <button class="btn btn-dark w-100 rounded-0 py-2" :disabled="busy">{{ busy ? 'در حال بررسی...' : mode==='login' ? 'ورود به حساب' : 'ایجاد حساب' }}</button>
    </form>
    <small>با ایجاد حساب، اطلاعات شما برای مدیریت درخواست‌های سفر استفاده می‌شود.</small>
  </div>
</div>
</template>
