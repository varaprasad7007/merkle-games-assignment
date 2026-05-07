<template>
  <div class="app-wrapper">
    <AppHeader />
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator />

    <main class="main-content">
      <NuxtPage />
    </main>

    <AppFooter />
  </div>
</template>
<script setup lang="ts">
import { provide } from 'vue';
import { useGamesService } from './services/games-services';
const gamesService = useGamesService();
provide('gamesService', gamesService);
</script>

<style lang="scss" scoped>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>