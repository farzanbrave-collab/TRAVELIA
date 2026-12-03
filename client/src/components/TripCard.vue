<script setup>
defineProps({ trip: Object })
</script>
<template>
<RouterLink :to="`/trips/${trip.id}`" class="trip-card-link">
  <article class="trip-card">
    <div class="trip-art" :style="{ '--art': trip.art || '#dce8e8' }">
      <img :src="trip.image ? `/uploads/${trip.image}` : `/art/${trip.artKey || 'sea'}.svg`" :alt="`تصویر ${trip.city}`" loading="lazy">
      <span class="trip-label">{{ trip.category }}</span>
      <span class="trip-rating">★ {{ trip.rating || 'جدید' }}</span>
    </div>
    <div class="trip-card-body">
      <div class="trip-meta"><span>{{ trip.country }}</span><span>{{ trip.days }}</span></div>
      <h3>{{ trip.title || trip.city }}</h3>
      <p>{{ trip.summary }}</p>
      <div class="trip-card-foot"><div><small>شروع قیمت از</small><strong>{{ Number(trip.price).toLocaleString('fa-IR') }} تومان</strong></div><span class="round-arrow">←</span></div>
    </div>
  </article>
</RouterLink>
</template>
