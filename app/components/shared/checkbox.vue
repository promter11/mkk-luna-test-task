<script setup lang="ts">
import CheckIcon from "~/components/icons/check.vue";

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
  }>(),
  {
    modelValue: false,
  },
);
</script>

<template>
  <label :class="$style.root">
    <span :class="[$style.box, modelValue && $style.checked]" tabindex="0">
      <CheckIcon v-if="modelValue" />
    </span>
    <input
      :checked="modelValue"
      :class="$style.input"
      tabindex="-1"
      type="checkbox"
      @change="emit('update:modelValue', !modelValue)"
    />
  </label>
</template>

<style module lang="scss">
.root {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  &:hover {
    .box:not(.checked) {
      background-color: #e9e9e9;
    }
  }
}

.box {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 16px;
  height: 16px;
  border: 1px solid #9f9f9f;
  border-radius: 4px;
  outline: none;
  transition:
    border-color 0.25s,
    background-color 0.25s;
  background-color: transparent;

  &.checked {
    border-color: #393433;
    background-color: #393433;
    color: #ffffff;
  }
}

.icon {
  animation: 0.5s draw ease forwards;
}

.input {
  position: absolute;
  width: 0;
  height: 0;
  visibility: hidden;
}

@keyframes draw {
  from {
    stroke-dasharray: 20;
    stroke-dashoffset: 20;
  }
  to {
    stroke-dasharray: 20;
    stroke-dashoffset: 0;
  }
}
</style>
