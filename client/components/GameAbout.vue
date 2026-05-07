<template>
  <section class="about-section">
    <h2>About this game</h2>
    <p class="description">{{ description }}</p>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  description?: string;
}>();
</script>

<style lang="scss" scoped>
.about-section {
  margin-bottom: $spacing-xl;

  h2 {
    font-size: 1.5rem;
    color: #fff;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: $spacing-sm;
    margin-bottom: $spacing-md;
  }

  .description {
    font-size: 1.1rem;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.85);
  }
}
</style>
