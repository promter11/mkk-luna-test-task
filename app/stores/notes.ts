import { defineStore } from "pinia";
import { ref, watch, onMounted } from "vue";

export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export interface Note {
  id: string;
  title: string;
  todos: Todo[];
}

const STORAGE_KEY = "notes-app";

export const useNotesStore = defineStore("notes", () => {
  const notes = ref<Note[]>([]);

  const addNote = (note: Note) => {
    notes.value.push(note);
  };

  const updateNote = (updatedNote: Note) => {
    const index = notes.value.findIndex((note) => note.id === updatedNote.id);
    if (index === -1) return;
    notes.value[index] = JSON.parse(JSON.stringify(updatedNote));
  };

  const deleteNote = (id: string) => {
    notes.value = notes.value.filter((note) => note.id !== id);
  };

  onMounted(() => {
    if (typeof localStorage !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      notes.value = saved ? JSON.parse(saved) : [];
    }
  });

  watch(
    notes,
    (value) => {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      }
    },
    {
      deep: true,
    },
  );

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
  };
});
