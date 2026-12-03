<script setup>
import {ref,onMounted} from 'vue'
import {api} from '../api'
const articles=ref([]),loading=ref(true),error=ref('')
onMounted(async()=>{try{articles.value=(await api('/articles')).articles}catch(e){error.value=e.message}finally{loading.value=false}})
</script>
<template><main class="container-xl content-page"><span class="eyebrow">TRAVELIA JOURNAL</span><h1>مجله <em>سفر</em></h1><p class="lead-copy">راهنماها، ایده‌ها و نکته‌هایی برای سفر آگاهانه‌تر.</p><p v-if="error" class="alert alert-warning">{{error}}</p><div v-if="loading">در حال بارگذاری مقاله‌ها...</div><div class="article-grid"><RouterLink v-for="a in articles" :key="a.id" :to="`/blog/${a.id}`" class="article-card"><div class="article-art"><span>TRAVELIA JOURNAL</span></div><div><small>{{a.date}}</small><h2>{{a.title}}</h2><p>{{a.excerpt}}</p><span class="text-link">ادامه مطلب ←</span></div></RouterLink></div></main></template>
