<template>
  <div class="hero-section">
    <div class="hero-image-container">
      <FallbackImage
        :src="heroImage"
        :alt="`${game.title} hero image`"
        loading="eager"
        fetchpriority="high" />
      <div class="hero-overlay"></div>
    </div>

    <div class="hero-content">
      <div class="badges">
        <span class="genre-badge">{{ game.genre?.name }}</span>
        <RatingBadge :rating="averageRating" />
      </div>
      <h1 class="title">{{ game.title }}</h1>
      <div class="meta-info">
        <span class="meta-item"
          ><strong>Released:</strong> {{ formattedDate }}</span
        >
        <span class="meta-item"
          ><strong>Developer:</strong> {{ game.developer?.name }}</span
        >
        <span class="meta-item"
          ><strong>Publisher:</strong> {{ game.publisher?.name }}</span
        >
        <span class="meta-item"
          ><strong>Platform:</strong> {{ game.platform }}</span
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Game } from "../types";

defineProps<{
  game: Game;
  heroImage?: string;
  averageRating?: number;
  formattedDate: string;
}>();
</script>

<style lang="scss" scoped>
.hero-section {
  position: relative;
  border-radius: $border-radius;
  overflow: hidden;
  margin-bottom: $spacing-xl;
  min-height: 400px;
  display: flex;
  align-items: flex-end;
  box-shadow: $box-shadow;
}

.hero-image-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba($color-background, 1) 0%,
    rgba($color-background, 0.4) 50%,
    rgba($color-background, 0.1) 100%
  );
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  padding: $spacing-xl;
  width: 100%;
}

.badges {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  margin-bottom: $spacing-sm;
}

.genre-badge {
  background-color: rgba($color-primary, 0.8);
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 0.9rem;
  font-weight: $font-weight-bold;
  backdrop-filter: blur(4px);
}

.title {
  font-size: 2.5rem;
  font-weight: $font-weight-bold;
  margin-bottom: $spacing-md;
  line-height: 1.1;

  @media (min-width: $bp-tablet) {
    font-size: 3.5rem;
  }
}

.meta-info {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-lg;
  color: $color-text-muted;
  font-size: 0.95rem;

  .meta-item {
    display: flex;
    gap: $spacing-xs;

    strong {
      color: #fff;
    }
  }
}
</style>
