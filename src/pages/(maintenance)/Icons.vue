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
import { ref, computed, onMounted } from 'vue';
import { GetGroup } from '@/scripts/functions';
import { SITE } from '@/site';
/// Setup
useHead({
  title: `Icons | ${SITE.name}`,
  meta: [
    { name: 'description', content: 'Browse the icon classes loaded from the icon stylesheets.' },
  ],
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
/// Lifecycle
// onMounted, not onBeforeMount: document.styleSheets does not exist during prerender.
onMounted(() => {
  // Push CSSStyleRules into proper array
  const rules: CSSStyleRule[] = [];
  let cssRuleList: CSSRuleList;
  for (let i = 0; i < document.styleSheets.length; i++) {
    try {
      cssRuleList = document.styleSheets[i].cssRules;
    } catch {
      continue; // Cross-origin stylesheets without CORS headers cannot be read.
    }
    for (let j = 0; j < cssRuleList.length; j++) {
      if (cssRuleList[j].type !== 1) continue; // Check if this is actualy a CSSStyleRule
      rules.push(cssRuleList[j] as CSSStyleRule);
    }
  }
  // Get Icon Prefixes
  const prefixes: string[] = rules
    .map((x) =>
      GetGroup(/^i\[class\^=["']?([a-z0-9]+-)["']?\], i\[class\*=" \1"\]$/, x.selectorText),
    )
    .filter((x) => !!x) as string[];
  //Set List of Icons
  Icons.value = rules
    .flatMap((x) => x.selectorText.match(/\.([^:]+)::before/g))
    .filter((x) => !!x && prefixes.some((y) => x.startsWith('.' + y)))
    .map((x) => GetGroup(/\.([^:]+)::before/g, x!))
    .filter((x) => !!x)
    .toSorted() as string[];
});
</script>
