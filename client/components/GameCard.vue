<template>
  <article
    class="game-card"
    @click="navigateToGame"
    role="button"
    tabindex="0"
    @keydown.enter="navigateToGame">
    <div class="card-image-container">
      <FallbackImage :src="coverImage" :alt="`${game.title} cover image`" />
      <div class="card-overlay">
        <RatingBadge :rating="game.average_rating" class="rating-badge-pos" />
      </div>
    </div>
    <div class="card-content">
      <div class="card-header">
        <h2 class="game-title" :title="game.title">{{ game.title }}</h2>
      </div>
      <div class="card-meta">
        <span class="genre">{{ displayGenre }}</span>
        <span class="release-date">{{ formattedDate }}</span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, inject } from "vue";
import { useRouter } from "vue-router";
import type { Game } from "../types";
import type { GamesService } from "../services/games-services";

const props = defineProps<{
  game: Game;
}>();

const router = useRouter();
const gamesService = inject<GamesService>("gamesService")!;

const navigateToGame = () => {
  router.push(`/games/${props.game.id}`);
};

const displayGenre = computed(() => {
  return props.game.genre?.name || "Unknown Genre";
});
const coverImage = computed(() => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.apiBaseUrl as string;
  const imageUrl = gamesService.getHeroImage(props.game);

  if (!imageUrl) return undefined;
  return gamesService.getFullImageUrl(imageUrl, baseUrl);
});

const formattedDate = computed(() => {
  if (!props.game.release_date) return "N/A";
  return gamesService.formatDate(props.game.release_date);
});
</script>

<style lang="scss" scoped>
.game-card {
  background-color: $color-surface;
  border-radius: $border-radius;
  overflow: hidden;
  box-shadow: $box-shadow;
  transition:
    transform $transition-speed,
    box-shadow $transition-speed;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid transparent;

  &:hover,
  &:focus-visible {
    transform: translateY(-8px);
    box-shadow: $box-shadow-hover;
    border-color: rgba($color-primary, 0.5);
    outline: none;

    .card-image-container :deep(.actual-image) {
      transform: scale(1.05);
    }
  }
}

.card-image-container {
  height: 250px;
  position: relative;
  overflow: hidden;
}

.card-overlay {
  position: absolute;
  top: $spacing-md;
  right: $spacing-md;
  z-index: 2;
}

.card-content {
  padding: $spacing-md;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-header {
  margin-bottom: $spacing-sm;
}

.game-title {
  font-size: 1.25rem;
  font-weight: $font-weight-bold;
  margin: 0;
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #fff;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-md;
  font-size: 14px;
  color: $color-text-muted;
}

.genre {
  background-color: rgba(255, 255, 255, 0.05);
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: $font-weight-medium;
  color: $color-secondary;
}

.card-footer {
  margin-top: auto;
  padding-top: $spacing-sm;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 0.85rem;
  color: $color-text-muted;
  display: flex;
  justify-content: flex-end;
}
</style>
