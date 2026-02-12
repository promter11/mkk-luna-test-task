<script setup lang="ts">
const emit = defineEmits<{
  cancel: [];
  confirm: [];
  "update:modelValue": [value: boolean];
}>();

defineProps({
  modelValue: Boolean,
});
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" :class="$style.root">
        <div :class="$style.content" @click.stop>
          <h2 :class="$style.title">
            <slot />
          </h2>
          <div :class="$style.actions">
            <button
              :class="[$style.button, $style.confirm]"
              type="button"
              @click="emit('confirm')"
            >
              Да
            </button>
            <button
              :class="[$style.button, $style.cancel]"
              type="button"
              @click="emit('cancel')"
            >
              Нет
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style module lang="scss">
.root {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
}

.content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 320px;
  max-width: 90%;
  padding: 20px;
  border-radius: 12px;
  background-color: #ffffff;
}

.title {
  margin: 0;
  font-size: 20px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.button {
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;

  &.cancel {
    background-color: #ef4444;
    color: #ffffff;
  }

  &.confirm {
    background-color: #e5e7eb;
  }
}
</style>
