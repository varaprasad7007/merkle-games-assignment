<template>
  <div class="controls" v-if="gamesService.getGamesRef().value.length > 0">
    <span class="sort-label">Sort by:</span>
    <div class="sort-toggle">
      <button
        class="toggle-btn"
        :class="{ active: modelValue === 'rating' }"
        :aria-pressed="modelValue === 'rating'"
        @click="$emit('update:modelValue', 'rating')">
        Rating
      </button>
      <button
        class="toggle-btn"
        :class="{ active: modelValue === 'date' }"
        :aria-pressed="modelValue === 'date'"
        @click="$emit('update:modelValue', 'date')">
        Release Date
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject } from "vue";
import type { GamesService } from "../services/games-services";

defineProps<{
  modelValue: "rating" | "date";
}>();

defineEmits<{
  (e: "update:modelValue", value: "rating" | "date"): void;
}>();

const gamesService = inject<GamesService>("gamesService")!;
</script>

<style lang="scss" scoped>
.controls {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.sort-label {
  color: $color-text-muted;
  font-size: 0.9rem;
}

.sort-toggle {
  display: flex;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 4px;
}

.toggle-btn {
  background: transparent;
  border: none;
  color: $color-text-muted;
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 0.9rem;
  font-weight: $font-weight-medium;
  transition: all $transition-speed;

  &:hover {
    color: #fff;
  }

  &.active {
    background-color: $color-primary;
    color: #fff;
    box-shadow: 0 2px 10px rgba($color-primary, 0.4);
  }
}
</style>
