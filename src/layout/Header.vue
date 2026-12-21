<template>
  <header
    class="bg-gray-25 absolute inset-0 h-50 border-b border-gray-200 shadow-sm"
    :class="{ 'md:left-220': mainStore.SidebarVisible }"
  >
    <i
      class="bi-list text-24 absolute inset-0 flex w-50 items-center justify-center hover:font-bold"
      @click="mainStore.SidebarVisible = !mainStore.SidebarVisible"
    />
    <h1 class="text-22 flex h-50 items-center justify-center" v-text="'Factory'" />
  </header>
</template>

<script setup lang="ts">
import { useMainStore } from '@/scripts/store';
const mainStore = useMainStore();
</script>
