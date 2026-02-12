<script setup lang="ts">
import { computed } from "vue";
import type { Note } from "~/stores/notes";

const MAX_TODOS = 3;

const emit = defineEmits<{
  edit: [];
  delete: [];
}>();

const props = defineProps<{
  note: Note;
}>();

const limitedTodos = computed(() => props.note.todos?.slice(0, MAX_TODOS));
</script>

<template>
  <article :class="$style.root">
    <div :class="$style.container">
      <h2 :class="$style.title">{{ note.title }}</h2>
      <ul v-if="limitedTodos.length" :class="$style.list">
        <li
          v-for="(todo, index) of limitedTodos"
          :key="todo.id"
          :class="[$style.listItem, todo.done && $style.done]"
        >
          {{ index + 1 }}. {{ todo.text }}
        </li>
        <li v-if="note.todos?.length > MAX_TODOS" :class="$style.listItem">
          &hellip;
        </li>
      </ul>
    </div>
    <div :class="$style.actions">
      <button :class="$style.button" type="button" @click="emit('edit')">
        Изменить
      </button>
      <button :class="$style.button" type="button" @click="emit('delete')">
        Удалить
      </button>
    </div>
  </article>
</template>

<style module lang="scss">
.root {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 16px;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3efee;
}

.container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title {
  margin: 0;
  font-size: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.listItem {
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: #333333;

  &.done {
    text-decoration: line-through;
    color: #888888;
  }
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
}

.button {
  border: none;
  border-radius: 12px;
  padding: 8px 12px;
  transition: background-color 0.25s;
  cursor: pointer;
  background-color: #e9e2e0;

  &:hover {
    background-color: #dfd4d2;
  }
}
</style>
