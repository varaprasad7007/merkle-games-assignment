<template>
  <section class="reviews-section" v-if="reviews && reviews.length > 0">
    <h2>User Reviews ({{ reviews.length }})</h2>
    <div class="reviews-list">
      <div v-for="review in reviews" :key="review.id" class="review-card">
        <div class="review-header">
          <div class="user-info">
            <div class="avatar">
              {{ review.user.username.charAt(0).toUpperCase() }}
            </div>
            <span class="username">{{ review.user.username }}</span>
          </div>
          <RatingBadge :rating="review.rating" />
        </div>
        <p class="review-text">"{{ review.review_text }}"</p>
      </div>
    </div>
  </section>
  <section class="reviews-section empty" v-else>
    <h2>User Reviews</h2>
    <p class="no-reviews">No reviews yet for this game.</p>
  </section>
</template>

<script setup lang="ts">
import type { UserReview } from "../types";

defineProps<{
  reviews?: UserReview[];
}>();
</script>

<style lang="scss" scoped>
.reviews-section {
  h2 {
    font-size: 1.5rem;
    color: #fff;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: $spacing-sm;
    margin-bottom: $spacing-lg;
  }
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.review-card {
  background-color: rgba(255, 255, 255, 0.03);
  border-radius: $border-radius-sm;
  padding: $spacing-md;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-sm;
}

.user-info {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, $color-primary, $color-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: $font-weight-bold;
  color: #fff;
}

.username {
  font-weight: $font-weight-medium;
  color: #fff;
}

.review-text {
  font-style: italic;
  color: $color-text-muted;
  margin: 0;
  line-height: 1.6;
}

.no-reviews {
  color: $color-text-muted;
  font-style: italic;
}
</style>
