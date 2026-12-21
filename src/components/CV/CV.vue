<script setup lang="ts">
import { ref } from 'vue'
import CVSection from './CVSection.vue'
import DecoratedSection from './DecoratedSection.vue'
import { CVData } from './CVData'

const {
  name,
  location,
  email,
  contacts,
  summary,
  languages,
  skills,
  workingHistoryMain,
  workingHistoryOld,
  projects,
  educationHistory,
  certification
} = CVData
const isExpanded = ref(false)
const print = () => window.print()
</script>

<template>
  <header class="cv-header">
    <div class="header-title">
      <h1>{{ name }}</h1>
      <button class="print-button" @click="print">Print</button>
    </div>
    <ul class="contact-list" aria-label="Contact information">
      <li>{{ location }}</li>
      <li v-if="email">
        <a :href="`mailto:${email}`">{{ email }}</a>
      </li>
      <li v-for="contact in contacts" :key="contact.href">
        <a :href="contact.href">{{ contact.text }}</a>
      </li>
    </ul>
  </header>

  <CVSection section-title="Summary" section-id="summary">
    <p
      v-for="(paragraph, index) in summary"
      :key="paragraph"
      :class="{ 'summary-lead': index === 0 }"
    >
      {{ paragraph }}
    </p>
    <p><strong>Languages:</strong> {{ languages }}</p>
  </CVSection>

  <CVSection section-title="Technical skills" section-id="skills">
    <dl class="skills-list">
      <div v-for="skill in skills" :key="skill.label">
        <dt>{{ skill.label }}:</dt>
        <dd>{{ skill.technologies }}</dd>
      </div>
    </dl>
  </CVSection>

  <CVSection section-title="Experience" section-id="experience">
    <DecoratedSection
      v-for="(item, index) in workingHistoryMain"
      :key="item.mainTitle"
      v-bind="item"
      :record-id="`exp-${index}`"
    />
    <div id="older-experience" class="older-experience" :class="{ expanded: isExpanded }">
      <DecoratedSection
        v-for="(item, index) in workingHistoryOld"
        :key="item.mainTitle"
        v-bind="item"
        :record-id="`exp-2${index}`"
      />
    </div>
    <button
      class="experience-toggle"
      :aria-label="isExpanded ? 'Show Less experience records' : 'Show More experience records'"
      :aria-expanded="isExpanded"
      aria-controls="older-experience"
      @click="isExpanded = !isExpanded"
    >
      Show {{ isExpanded ? 'Less' : 'More...' }}
    </button>
  </CVSection>

  <CVSection section-title="Open source and personal projects" section-id="projects">
    <DecoratedSection v-for="project in projects" :key="project.mainTitle" v-bind="project" />
  </CVSection>

  <CVSection section-title="Education and certification" section-id="edu_cert">
    <DecoratedSection v-for="item in educationHistory" :key="item.mainTitle" v-bind="item" />
    <p class="certification">
      {{ certification.name }} ({{ certification.date }})
      <a :href="certification.link.href">{{ certification.link.text }}</a>
    </p>
  </CVSection>
</template>
