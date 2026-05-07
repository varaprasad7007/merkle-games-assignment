<template>
  <div class="loading-state">
    <div class="spinner"></div>
    <p>Loading amazing games...</p>
  </div>
</template>

<style lang="scss" scoped>
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
  color: $color-text-muted;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba($color-primary, 0.3);
  border-radius: 50%;
  border-top-color: $color-primary;
  animation: spin 1s ease-in-out infinite;
  margin-bottom: $spacing-md;
}
</style>
