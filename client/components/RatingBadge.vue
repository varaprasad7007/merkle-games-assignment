<template>
  <div
    class="rating-badge"
    :class="ratingClass"
    :aria-label="`Rating: ${formattedRating} out of 5`">
    <span class="material-symbols-outlined" aria-hidden="true">star_rate</span>
    <span class="rating-value" aria-hidden="true">{{ formattedRating }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  rating: number | undefined;
}>();

const formattedRating = computed(() => {
  const rating = props.rating;

  if (rating == null || isNaN(rating)) return "N/A";

  return rating.toFixed(1);
});

const ratingClass = computed(() => {
  if (!props.rating) return "rating-none";
  if (props.rating >= 4.0) return "rating-high";
  if (props.rating >= 2.5) return "rating-medium";
  return "rating-low";
});
</script>

<style lang="scss" scoped>
.rating-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: $font-weight-bold;
  font-size: 0.9rem;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.2);

  &.rating-high {
    background-color: rgba($color-success, 0.2);
    color: $color-success;
    border-color: rgba($color-success, 0.5);
  }

  &.rating-medium {
    background-color: rgba(255, 193, 7, 0.2);
    color: #ffc107;
    border-color: rgba(255, 193, 7, 0.5);
  }

  &.rating-low {
    background-color: rgba($color-error, 0.2);
    color: $color-error;
    border-color: rgba($color-error, 0.5);
  }
}

.rating-icon {
  font-size: 0.8rem;
}
</style>
