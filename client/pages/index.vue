<template>
  <div class="container index-page">
    <div class="page-header">
      <h1 class="page-title">Featured Games</h1>
      <div class="header-actions">
        <GameSearch v-model="searchQuery" />
      </div>
      <GameSortControls v-model="sortBy" />
    </div>

    <GameLoader v-if="gamesService.getLoadingRef().value" />

    <LazyGameError
      v-else-if="gamesService.getErrorRef().value"
      @retry="refresh" />

    <div v-else class="games-grid">
      <GameCard v-for="game in sortedGames" :key="game.id" :game="game" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject } from "vue";
import type { GamesService } from "../services/games-services";
const gamesService = inject<GamesService>("gamesService")!;
const sortBy = ref<"rating" | "date">("rating");
const searchQuery = ref("");

const fetchGames = async () => {
  try {
    const cachedGames = gamesService.getGamesRef().value;
    if (cachedGames && cachedGames.length > 0) {
      return;
    }
    const ids = await gamesService.fetchGameIdsByDateRange(
      "2015-01-01",
      "2017-12-31",
    );
    if (!ids || ids.length === 0) {
      gamesService.setGames([]);
      return;
    }
    const shuffledIds = gamesService.shuffleAndSlice(ids, 15);
    await gamesService.loadGamesByIds(shuffledIds);
  } catch (err) {
    console.error("Error fetching games:", err);
  }
};

onMounted(() => {
  fetchGames();
});

const refresh = fetchGames;

const sortedGames = computed(() => {
  const games = gamesService.getGamesRef().value;
  if (!games) return [];

  let filtered = [...games];

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (game) =>
        game.title.toLowerCase().includes(query) ||
        (game.genre?.name && game.genre.name.toLowerCase().includes(query)),
    );
  }

  return filtered.sort((a, b) => {
    if (sortBy.value === "rating") {
      const ratingA = a.average_rating || 0;
      const ratingB = b.average_rating || 0;
      return ratingB - ratingA;
    } else {
      const dateA = new Date(a.release_date).getTime();
      const dateB = new Date(b.release_date).getTime();
      return dateB - dateA;
    }
  });
});

useHead({
  title: "Featured Games | GameExplorer",
  meta: [
    {
      name: "description",
      content: "Explore 15 amazing games released between 2015 and 2017.",
    },
  ],
});
</script>

<style lang="scss" scoped>
.index-page {
  padding-top: $spacing-xl;
  padding-bottom: $spacing-xl;
}

.page-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: $spacing-xl;
  gap: $spacing-md;

  @media (min-width: $bp-desktop) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.header-actions {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  width: 100%;

  @media (min-width: $bp-tablet) {
    flex-direction: row;
    width: auto;
    align-items: center;
  }
}

.page-title {
  font-size: 16px;
  font-weight: $font-weight-bold;
  margin: 0;
  background: linear-gradient(90deg, #fff, $color-text-muted);
  background-clip: text;
}

.games-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: $spacing-lg;

  @media (min-width: $bp-tablet) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: $bp-desktop) {
    grid-template-columns: repeat(3, 1fr);
    gap: $spacing-xl;
  }
}
</style>
