<template>
  <div class="error-state">
    <p>Oops! Something went wrong while fetching the games.</p>
    <button class="retry-btn" @click="$emit('retry')">Try Again</button>
  </div>
</template>

<style lang="scss" scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
  color: $color-text-muted;
}

.retry-btn {
  margin-top: $spacing-md;
  background-color: $color-primary;
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: $border-radius-sm;
  font-weight: $font-weight-bold;
}
</style>
