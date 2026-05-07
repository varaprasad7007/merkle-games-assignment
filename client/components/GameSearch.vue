<template>
  <div class="search-wrapper">
    <span class="material-symbols-outlined search-icon" aria-hidden="true"
      >search</span
    >
    <input
      type="text"
      class="search-input"
      placeholder="Search games..."
      aria-label="Search games by title or genre"
      :value="modelValue"
      @input="onInput" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

let timeoutId: ReturnType<typeof setTimeout> | null = null;

const onInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value;

  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  timeoutId = setTimeout(() => {
    emit("update:modelValue", value);
  }, 300); // 300ms debounce
};
</script>

<style lang="scss" scoped>
.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 300px;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: $color-text-muted;
  font-size: 20px;
}

.search-input {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 8px 16px 8px 40px;
  color: #fff;
  font-size: 0.95rem;
  font-family: inherit;
  transition: all $transition-speed;

  &:focus {
    outline: none;
    border-color: $color-primary;
    background-color: rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 0 2px rgba($color-primary, 0.2);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }
}
</style>
