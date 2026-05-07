<template>
  <header class="app-header">
    <div class="container header-content">
      <NuxtLink to="/" class="logo" aria-label="Game Explorer Home">
        <span class="material-symbols-outlined" aria-hidden="true"
          >sports_esports</span
        >
        <span class="logo-text">GameExplorer</span>
      </NuxtLink>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  background-color: rgba($color-surface, 0.8);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid $color-border;
}

.header-content {
  display: flex;
  align-items: center;
  height: 70px;
}

.logo {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: 1.5rem;
  font-weight: $font-weight-bold;

  .logo-text {
    color: $color-primary;
    font-weight: 600;
  }
}
</style>
