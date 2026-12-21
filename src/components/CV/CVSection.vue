<script setup lang="ts">
defineProps<{
  sectionTitle: string
  sectionId: string
}>()
</script>

<template>
  <section class="cv-section" :aria-labelledby="sectionId">
    <h2 :id="sectionId" class="section-heading">{{ sectionTitle }}</h2>
    <slot />
  </section>
</template>
