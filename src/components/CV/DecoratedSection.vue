<script setup lang="ts">
defineProps<{
  recordId?: string
  mainTitle: string
  subTitle?: string
  subStrings?: string[]
  paragraphs?: string[]
  list?: string[]
  links?: { text: string; href: string }[]
}>()
</script>

<template>
  <article :id="recordId" class="cv-record">
    <h3>
      {{ mainTitle
      }}<template v-if="subTitle">
        <span class="record-role"> / {{ subTitle }}</span></template
      >
    </h3>
    <p v-for="item in subStrings" :key="item" class="record-detail">{{ item }}</p>
    <p v-for="paragraph in paragraphs" :key="paragraph">{{ paragraph }}</p>
    <ul v-if="list?.length">
      <li v-for="item in list" :key="item">{{ item }}</li>
    </ul>
    <ul v-if="links?.length" class="project-links">
      <li v-for="link in links" :key="link.href">
        <a :href="link.href">{{ link.text }}</a>
      </li>
    </ul>
  </article>
</template>
