<template>
  <div class="image-wrapper">
    <NuxtImg
      v-if="src && !hasError"
      :src="src"
      :alt="alt"
      class="actual-image"
      :loading="loading"
      :fetchpriority="fetchpriority"
      placeholder
      @error="handleError" />
    <div v-else class="fallback">
      <span class="material-symbols-outlined" aria-hidden="true">
        sports_esports
      </span>
      <span class="fallback-text">Image Not Available</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    src?: string;
    alt: string;
    loading?: "lazy" | "eager";
    fetchpriority?: "high" | "low" | "auto";
  }>(),
  {
    loading: "lazy",
    fetchpriority: "auto",
  },
);

const hasError = ref(false);
watch(
  () => props.src,
  () => {
    hasError.value = false;
  },
);

const handleError = () => {
  hasError.value = true;
};
</script>

<style scoped lang="scss">
.image-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background-color: $color-surface;
}

.actual-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform $transition-speed;
}

.fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: $color-text-muted;
  background: linear-gradient(135deg, $color-surface, $color-surface-hover);
  padding: $spacing-md;
  text-align: center;

  span.material-symbols-outlined {
    font-size: 2.5rem;
    margin-bottom: $spacing-sm;
    opacity: 0.5;
  }

  .fallback-text {
    font-size: 0.9rem;
    font-weight: $font-weight-medium;
  }
}
</style>
