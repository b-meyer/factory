<template>
  <aside class="bg-primary-700 text-gray-150 absolute inset-0 z-50 flex w-220 flex-col">
    <div class="bg-primary-750 relative flex h-50 items-center justify-center">
      <a class="" href="/">
        <i class="text-24 bi-buildings" />
      </a>
      <div
        class="absolute right-0 flex h-50 w-50 items-center justify-center md:hidden"
        @click="mainStore.SidebarVisible = false"
      >
        <i class="bi-x text-35" />
      </div>
    </div>
    <div class="flex flex-auto flex-col">
      <div v-for="(section, s_i) in Menu" :key="s_i">
        <a
          v-for="(link, l_i) in Array.isArray(section) ? section : []"
          :key="l_i"
          class="hover:bg-primary-650 flex h-45 items-center gap-15 p-15"
          :href="link.Link"
        >
          <i class="text-15" :class="link.Icon" />
          <div v-text="link.Text" />
        </a>
        <div
          v-if="!Array.isArray(section)"
          class="hover:bg-primary-650 flex h-45 items-center gap-15 p-15"
          :class="{ 'bg-primary-675': Active === section.Category }"
          @click="Select(section.Category)"
        >
          <i class="text-15" :class="section.Icon" />
          <div v-text="section.Category" />
          <i
            class="text-12 ml-auto"
            :class="['bi-chevron-' + (Active == section.Category ? 'down' : 'left')]"
          />
        </div>
        <a
          v-for="(link, l_i) in (section as any).Links"
          v-show="Active == (section as any).Category"
          :key="l_i"
          class="bg-primary-675 text-14 hover:bg-primary-650 flex h-45 items-center gap-15 p-15"
          :href="link.Link"
        >
          <div class="pl-30" v-text="link.Text" />
        </a>
      </div>
    </div>
  </aside>
  <div
    class="absolute inset-0 z-40 bg-gray-800 opacity-80 md:hidden"
    @click="mainStore.SidebarVisible = false"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useMainStore } from '@/scripts/store';
/// Type
enum MenuCategory {
  Colors = 'Colors',
  Motor = 'Motor',
  ChiLambda = 'Leagues',
}
/// Setup
const mainStore = useMainStore();
/// Data
const Active = ref<MenuCategory>(null!);
const Menu = [
  // XA (Chi Lambda / Leagues) menu hidden for now; routes in src/pages/chilambda/ still work via direct links.
  // {
  //   Category: MenuCategory.ChiLambda,
  //   Icon: 'x-XA',
  //   Links: [
  //     { Text: 'Player Cards', Link: '/chilambda/playercards' },
  //     { Text: 'Beer Die', Link: '/chilambda/beerdie' },
  //     { Text: 'FFL', Link: '/chilambda/ffl' },
  //     //{ Text: 'Bags', Link: '/chilambda/bags' },
  //   ],
  // },
  {
    Category: MenuCategory.Motor,
    Icon: 'bi-gear',
    Links: [
      { Text: 'Gear', Link: '/motor/gear' },
      { Text: 'Gear T', Link: '/motor/geart' },
      { Text: 'STL', Link: '/motor/stl' },
      { Text: 'Mk4', Link: '/motor/mk4' },
    ],
  },
  {
    Category: MenuCategory.Colors,
    Icon: 'bi-palette',
    Links: [
      { Text: 'Linux', Link: '/colors/linux' },
      { Text: 'Human', Link: '/colors/human' },
    ],
  },
  [{ Icon: 'bi-lightning-charge', Text: 'Icons', Link: '/Icons' }],
];
/// Methods
const Select = (category: MenuCategory) =>
  (Active.value = Active.value === category ? null! : category);
</script>
