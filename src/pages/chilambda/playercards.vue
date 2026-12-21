<template>
  <div
    class="grid grid-cols-6 items-center justify-center gap-20 p-15 max-[1630px]:grid-cols-5 max-[1360px]:grid-cols-4 max-[1090px]:grid-cols-3 max-[820px]:grid-cols-2 max-[550px]:grid-cols-1"
  >
    <div class="relative col-span-full flex-auto bg-white max-sm:hidden">
      <div class="pointer-events-none absolute inset-0 flex items-center pl-15">
        <i class="bi-search text-16" />
      </div>
      <input
        v-model="Search"
        class="border-input h-32 w-full rounded pr-10 pl-40"
        placeholder="Search..."
      />
    </div>
    <div
      v-for="name in Names"
      :key="name"
      class="card m-auto flex h-350 w-250 flex-col items-center justify-center gap-10"
    >
      <img :src="NoPic" class="h-200 w-150 rounded-[50%]" />
      <span v-text="name" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { ref } from 'vue';
import NoPic from '@/images/NoPic.png';
import { SITE } from '@/site';
/// Setup
useHead({
  title: `Player Cards | ${SITE.name}`,
  meta: [{ name: 'description', content: 'League player cards.' }],
});
/// Data
const Search = ref<string>('');
const Names = [
  'Dolph',
  'Duff',
  'Jaws',
  'Foreman',
  'Snoop',
  'Gil',
  'Vixen',
  'Yasso',
  'Dugo',
  'Ringo',
  'Cedar',
  'Pug',
  'Bean',
  'Gene',
  'Peel',
  'Rusty',
  'Guppy',
  'Snap',
  'Sparrow',
  'Devo',
  'Pat',
];
</script>
