<template>
  <div class="card m-20 flex flex-auto flex-col">
    <div class="flex items-center gap-20 border-b border-gray-200 p-20">
      <h1 class="text-2xl font-medium">Icons</h1>
      <div class="relative flex-auto max-sm:hidden">
        <div class="pointer-events-none absolute inset-0 flex items-center pl-15">
          <i class="bi-search text-16" />
        </div>
        <input
          v-model="Search"
          class="border-input h-32 w-full rounded pr-10 pl-40"
          placeholder="Search..."
        />
      </div>
    </div>
    <div class="grid grid-cols-9 gap-20 p-20">
      <div v-for="icon in Filtered" :key="icon" class="flex flex-col items-center justify-center">
        <i class="p-15 text-4xl" :class="[icon]" />
        <span class="text-center" v-text="icon" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import iconMap from 'bootstrap-icons/font/bootstrap-icons.json';
import { ref, computed } from 'vue';
import { SITE } from '@/site';
/// Setup
useHead({
  title: `Icons | ${SITE.name}`,
  meta: [{ name: 'description', content: 'Browse the Bootstrap Icons.' }],
});
/// Data
const Search = ref<string>('');
const Icons = ref<string[]>([]);
/// Computed
const Filtered = computed(() =>
  !Search.value
    ? Icons.value
    : Icons.value.filter((x) =>
        Search.value.split(' ').every((s) => x.toLowerCase().indexOf(s.toLowerCase()) + 1),
      ),
);
/// Data (continued)
// Icons come from the bootstrap-icons package list, so the page doesn't depend on how the
// bundled stylesheet's selectors are written.
Icons.value = Object.keys(iconMap)
  .map((name) => `bi-${name}`)
  .toSorted();
</script>
