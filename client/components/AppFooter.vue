<template>
  <footer class="app-footer">
    <div class="container">
      <p>&copy; {{ currentYear }} GameExplorer</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<style lang="scss" scoped>
.app-footer {
  background: $color-surface;
  padding: $spacing-xl 0;
  border-top: 1px solid $color-border;
  text-align: center;
  color: $color-text-muted;
}
</style>
