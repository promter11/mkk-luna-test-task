<script setup lang="ts">
import { ref } from "vue";
import { useRoute, navigateTo } from "#app";
import TodoItem from "~/components/todo-item.vue";
import { useNotesStore } from "~/stores/notes";
import type { Note } from "~/stores/notes";
import { nanoid } from "nanoid";

definePageMeta({
  middleware: "redirect",
});

const route = useRoute();
const notesStore = useNotesStore();

const isNew = route.params.id === "new";

const note = ref<Note>({
  id: isNew ? nanoid() : "",
  title: "",
  todos: [],
});

useHead(() => ({
  title: isNew ? `Создание заметки` : "Редактирование заметки",
}));

const showConfirmationModal = ref(false);

const notesHistory = useHistory(note);

if (!isNew) {
  const existing = notesStore.notes.find((note) => note.id === route.params.id);
  if (existing) {
    note.value = JSON.parse(JSON.stringify(existing));
  }
}

const save = () => {
  if (isNew) {
    notesStore.addNote({
      id: note.value.id,
      title: note.value.title,
      todos: note.value.todos,
    });
  } else {
    notesStore.updateNote(note.value);
  }

  navigateTo("/");
};

const updateTitle = (value: string) => {
  notesHistory.push();
  note.value.title = value;
};

const updateTodo = (todoId: string, updates: Partial<Todo>) => {
  notesHistory.push();
  const todo = note.value.todos.find((todo) => todo.id === todoId);
  if (!todo) return;
  Object.assign(todo, updates);
};

const addTodo = () => {
  notesHistory.push();
  note.value.todos.push({ id: nanoid(), text: "", done: false });
};

const deleteTodo = (todoId: string) => {
  notesHistory.push();
  note.value.todos = note.value.todos.filter((todo) => todo.id !== todoId);
};

const confirmCancel = () => {
  showConfirmationModal.value = false;
  navigateTo("/");
};
</script>

<template>
  <div :class="$style.root">
    <div :class="$style.container">
      <h1 :class="$style.title">
        {{ isNew ? "Создание заметки" : "Редактирование заметки" }}
      </h1>
      <button :class="$style.button" type="button" @click="addTodo">
        Добавить задачу
      </button>
    </div>
    <input
      :class="$style.input"
      placeholder="Название заметки"
      :value="note.title"
      @input="(event) => updateTitle((event.target as HTMLInputElement).value)"
    />
    <div v-if="note.todos.length" :class="$style.list">
      <h3 :class="$style.subtitle">Задачи</h3>
      <TodoItem
        v-for="todo of note.todos"
        :key="todo.id"
        :todo="todo"
        @delete="deleteTodo(todo.id)"
        @update="(payload) => updateTodo(todo.id, payload)"
      />
    </div>
    <div :class="$style.actions">
      <button :class="$style.action" type="button" @click="save">
        Сохранить
      </button>
      <button
        :class="$style.action"
        type="button"
        @click="showConfirmationModal = true"
      >
        Отмена
      </button>
      <button :class="$style.action" type="button" @click="notesHistory.undo">
        Отменить изменение
      </button>
      <button :class="$style.action" type="button" @click="notesHistory.redo">
        Повторить изменение
      </button>
    </div>
    <ConfirmationModal
      v-model="showConfirmationModal"
      @cancel="showConfirmationModal = false"
      @confirm="confirmCancel"
    >
      Отменить редактирование?
    </ConfirmationModal>
  </div>
</template>

<style module lang="scss">
.root {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;

  @media (max-width: 599px) {
    flex-direction: column;
    align-items: baseline;
  }
}

.title {
  margin: 0;
  font-size: 28px;
}

.subtitle {
  margin: 0;
  font-size: 12px;
  text-transform: uppercase;
  color: #d1a28b;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.button {
  width: fit-content;
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  transition: background-color 0.25s;
  cursor: pointer;
  background-color: #393433;
  color: #f9f5f4;

  &:hover {
    background-color: #4b4848;
  }
}

.input {
  height: 42px;
  padding: 12px 16px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  outline: none;
  background-color: #f3efee;
  color: #222222;

  &:focus {
    border-color: #cbbab6;
  }
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.action {
  width: fit-content;
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  transition: background-color 0.25s;
  cursor: pointer;
  user-select: none;
  background-color: #f3efee;
  color: #222222;

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &:hover {
    background-color: #dfd4d2;
  }
}
</style>
