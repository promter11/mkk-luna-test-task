<script setup lang="ts">
import type { Todo } from "~/stores/notes";
import Checkbox from "~/components/shared/checkbox.vue";
import DeleteIcon from "~/components/icons/delete.vue";

const emit = defineEmits<{
  delete: [];
  update: [payload: Partial<Todo>];
}>();

const props = defineProps<{
  todo: Todo;
}>();
</script>

<template>
  <div :class="$style.root">
    <div :class="$style.container">
      <Checkbox
        :class="$style.checkbox"
        :model-value="todo.done"
        @update:model-value="(done) => emit('update', { done })"
      />
      <input
        :class="$style.input"
        type="text"
        placeholder="Введите задачу"
        :value="todo.text"
        @input="
          (event) =>
            emit('update', {
              ...props.todo,
              text: (event.target as HTMLInputElement).value,
            })
        "
      />
    </div>
    <button :class="$style.button" @click="$emit('delete')">
      <DeleteIcon :class="$style.icon" />
    </button>
  </div>
</template>

<style module lang="scss">
.root {
  display: flex;
  align-items: center;
  gap: 8px;
}

.container {
  display: flex;
  flex-grow: 1;
  align-items: center;
  height: 42px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3efee;
}

.input {
  flex-grow: 1;
  padding: 12px 16px 12px 0;
  border: none;
  outline: none;
  background-color: #f3efee;
}

.checkbox {
  margin: 12px 16px;
}

.button {
  border: none;
  cursor: pointer;
  background: none;
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
