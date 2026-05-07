<template>
  <div class="container detail-page">
    <div class="navigation-bar">
      <NuxtLink to="/" class="back-btn">
        <span class="material-symbols-outlined">arrow_back</span> Back to Games
      </NuxtLink>
    </div>

    <div v-if="gamesService.getLoadingRef().value" class="loading-state">
      <div class="spinner"></div>
    </div>

    <div
      v-else-if="gamesService.getErrorRef().value || !game"
      class="error-state">
      <h2>Game Not Found</h2>
      <p>We couldn't find the details for this game.</p>
    </div>

    <div v-else class="game-details fade-in">
      <GameHero
        :game="game"
        :heroImage="heroImage"
        :averageRating="averageRating"
        :formattedDate="formattedDate" />
      <div class="content-section">
        <div class="main-column">
          <LazyGameAbout :description="game.description" />
          <LazyGameReviews :reviews="game.reviews" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useRuntimeConfig } from "#app";
import type { Game } from "../../types";
import type { GamesService } from "../../services/games-services";

const route = useRoute();
const gamesService = inject<GamesService>("gamesService")!;
const gameId = Number(route.params.id);

const game = computed(() => gamesService.getCurrentGameRef().value);

const fetchGameData = async () => {
  try {
    const cachedGame = gamesService.getCurrentGameRef().value;

    if (cachedGame && cachedGame.id === gameId) {
      const cachedStats = gamesService.getGameStatsRef().value;
      if (!cachedStats) {
        const stats = await gamesService.fetchGameStats(gameId);
        if (stats) {
          gamesService.setGameStats(stats);
        }
      }
      return;
    }
    const [gameDetail, gameStats] = await Promise.all([
      gamesService.fetchGameById(gameId),
      gamesService.fetchGameStats(gameId),
    ]);

    if (gameDetail && gameStats) {
      gamesService.setGameStats(gameStats);
    }
  } catch (err) {
    console.error("Error fetching game data:", err);
  }
};

onMounted(() => {
  fetchGameData();
});

const heroImage = computed(() => {
  if (!game.value || !game.value.images) return undefined;
  const config = useRuntimeConfig();
  const baseUrl = config.public.apiBaseUrl as string;
  const heroUrl = gamesService.getHeroImage(game.value);
  return heroUrl ? gamesService.getFullImageUrl(heroUrl, baseUrl) : undefined;
});

const averageRating = computed(() => {
  return gamesService.getGameStatsRef().value?.average_rating;
});

const formattedDate = computed(() => {
  if (!game.value?.release_date) return "N/A";
  return gamesService.formatDate(game.value.release_date);
});

useHead(() => ({
  title: game.value ? `${game.value.title} | GameExplorer` : "Loading Game...",
  meta: [
    {
      name: "description",
      content: game.value?.description || "Game details page",
    },
  ],
}));
</script>

<style lang="scss" scoped>
.detail-page {
  padding-bottom: $spacing-xl;
}

.navigation-bar {
  padding: $spacing-lg 0;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  color: $color-text-muted;
  font-weight: $font-weight-medium;
  &:hover {
    color: #fff;
  }
}

.content-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: $spacing-xl;

  @media (min-width: $bp-desktop) {
    grid-template-columns: 2fr 1fr;
  }
}

.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba($color-primary, 0.3);
  border-radius: 50%;
  border-top-color: $color-primary;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
