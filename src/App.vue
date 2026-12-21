<script setup lang="ts">
import AppHeader from '@/layout/Header.vue';
import AppSidebar from '@/layout/Sidebar.vue';
import { useMainStore } from '@/scripts/store';
/// Setup
const mainStore = useMainStore();
</script>

<template>
  <AppSidebar v-if="mainStore.SidebarVisible" />
  <AppHeader />
  <main
    class="absolute inset-0 top-50 overflow-auto bg-gray-50"
    :class="{ 'md:left-220': mainStore.SidebarVisible }"
  >
    <RouterView />
  </main>
</template>
