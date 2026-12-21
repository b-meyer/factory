<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { SITE } from '@/site';

useHead({
  title: SITE.name,
  meta: [{ name: 'description', content: `${SITE.name}: a sandbox UI for small projects.` }],
});
/// Data
// Links use the exact canonical route casing (Azure SWA static file lookup is case-sensitive).
const Sections = [
  {
    Title: 'Motor',
    Icon: 'bi-gear',
    Links: [
      {
        Text: 'Gear',
        Link: '/motor/gear',
        Icon: 'bi-gear',
        Description: 'Involute gear profile generator',
      },
      {
        Text: 'Gear T',
        Link: '/motor/geart',
        Icon: 'bi-gear-wide-connected',
        Description: 'Gear train simulator',
      },
      {
        Text: 'STL',
        Link: '/motor/stl',
        Icon: 'bi-box',
        Description: '3D gear viewer and STL export',
      },
      { Text: 'Mk4', Link: '/motor/mk4', Icon: 'bi-magnet', Description: 'Magnetic motor layout' },
    ],
  },
  {
    Title: 'Colors',
    Icon: 'bi-palette',
    Links: [
      {
        Text: 'Human',
        Link: '/Colors/Human',
        Icon: 'bi-eyedropper',
        Description: 'Gradient picker',
      },
      {
        Text: 'Linux',
        Link: '/Colors/Linux',
        Icon: 'bi-terminal',
        Description: 'Theme palette generator',
      },
    ],
  },
  {
    Title: 'Utilities',
    Icon: 'bi-lightning-charge',
    Links: [
      {
        Text: 'Icons',
        Link: '/Icons',
        Icon: 'bi-lightning-charge',
        Description: 'Bootstrap Icons browser',
      },
    ],
  },
];
</script>

<template>
  <div class="flex flex-col gap-20 p-20">
    <section v-for="section in Sections" :key="section.Title" class="flex flex-col gap-10">
      <h2 class="text-18 flex items-center gap-10 font-medium text-gray-800">
        <i :class="section.Icon" />
        <span v-text="section.Title" />
      </h2>
      <div class="grid grid-cols-1 gap-15 sm:grid-cols-2 lg:grid-cols-4">
        <a
          v-for="link in section.Links"
          :key="link.Link"
          class="card flex items-center gap-15 p-15 hover:bg-gray-50"
          :href="link.Link"
        >
          <i class="text-28 text-primary-700" :class="link.Icon" />
          <div class="flex flex-col">
            <span class="text-16 font-medium" v-text="link.Text" />
            <span class="text-13 text-gray-600" v-text="link.Description" />
          </div>
        </a>
      </div>
    </section>
  </div>
</template>
