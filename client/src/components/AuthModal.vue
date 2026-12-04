<script setup>
import { ref } from 'vue'
import { api } from '../api'
import { useAuthStore } from '../stores/auth'
const emit = defineEmits(['close','done'])
const auth = useAuthStore()
const mode = ref('login'), name = ref(''), email = ref(''), password = ref(''), error = ref(''), busy = ref(false), showPassword = ref(false)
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
      <label>رمز عبور
        <span class="password-field">
          <input v-model="password" :type="showPassword ? 'text' : 'password'" required minlength="8" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'">
          <button class="password-toggle" type="button" @click="showPassword = !showPassword" :aria-label="showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'" :title="showPassword ? 'مخفی کردن رمز' : 'نمایش رمز'">
            <svg v-if="!showPassword" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15.7 15.7 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.5 10.5 0 0 0 4-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
          </button>
        </span>
      </label>
      <p v-if="error" class="error-text">{{ error }}</p>
      <button class="btn btn-dark w-100 rounded-0 py-2" :disabled="busy">{{ busy ? 'در حال بررسی...' : mode==='login' ? 'ورود به حساب' : 'ایجاد حساب' }}</button>
    </form>
    <small>با ایجاد حساب، اطلاعات شما برای مدیریت درخواست‌های سفر استفاده می‌شود.</small>
  </div>
</div>
</template>
<style scoped>
.password-field{position:relative;display:block}
.password-field input{width:100%;padding-left:3rem}
.password-toggle{position:absolute;left:.65rem;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:2rem;height:2rem;padding:.35rem;border:0;background:transparent;color:inherit;opacity:.7;cursor:pointer}
.password-toggle:hover{opacity:1}
.password-toggle svg{width:1.2rem;height:1.2rem;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
</style>
