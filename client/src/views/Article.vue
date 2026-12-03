<script setup>
import {ref,onMounted} from 'vue'
import {useRoute} from 'vue-router'
import {api} from '../api'
const route=useRoute(),article=ref(null),error=ref('')
onMounted(async()=>{try{article.value=(await api(`/articles/${route.params.id}`)).article}catch(e){error.value=e.message}})
</script>
<template><main class="container-xl content-page"><p v-if="error">{{error}}</p><article v-if="article" class="article-detail"><span class="eyebrow">مجله سفر · {{article.date}}</span><h1>{{article.title}}</h1><p class="lead-copy">{{article.excerpt}}</p><div class="article-body" v-html="article.body"></div><RouterLink to="/blog" class="text-link">← بازگشت به مجله</RouterLink></article></main></template>
