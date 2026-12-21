<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { SITE } from '@/site';

useHead({
  title: SITE.name,
  meta: [{ name: 'description', content: `${SITE.name}: a sandbox UI for small projects.` }],
});
</script>

<template>
  <div />
</template>
