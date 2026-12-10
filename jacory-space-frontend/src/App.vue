<template>
  <div>
    <SmoothScroll />
    <Navbar />
    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import SmoothScroll from './components/SmoothScroll.vue'

const route = useRoute()
const { t } = useI18n()

const siteUrl = 'https://jacoryspace.top'
const pageMeta = computed(() => {
  const isPost = route.name === 'BlogPost'
  const name = isPost ? 'BlogPost' : 'Blog'

  return {
    title: t(`interface.pages.${name}.title`),
    description: t(`interface.pages.${name}.description`),
    path: isPost ? route.path : '/blog',
    type: isPost ? 'article' : 'website',
  }
})

useHead(() => {
  const meta = pageMeta.value
  const canonicalUrl = new URL(meta.path, siteUrl).href
  const head = {
    title: meta.title,
    meta: [
      { key: 'description', name: 'description', content: meta.description },
      { key: 'robots', name: 'robots', content: 'index, follow' },
      { key: 'og:title', property: 'og:title', content: meta.title },
      { key: 'og:description', property: 'og:description', content: meta.description },
      { key: 'og:type', property: 'og:type', content: meta.type },
      { key: 'og:url', property: 'og:url', content: canonicalUrl },
      { key: 'og:site_name', property: 'og:site_name', content: 'Jacory Space' },
      { key: 'twitter:card', name: 'twitter:card', content: 'summary' },
    ],
    link: [{ key: 'canonical', rel: 'canonical', href: canonicalUrl }],
  }

  return head
})
</script>
