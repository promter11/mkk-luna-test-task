<script setup lang="ts">
import { ref } from "vue";
import ConfirmationModal from "~/components/confirmation-modal.vue";
import NoteCard from "~/components/note-card.vue";
import { useNotesStore } from "~/stores/notes";
import { navigateTo } from "#app";

useHead(() => ({
  title: "Тестовое задание Frontend developer в МКК Луна",
}));

const notesStore = useNotesStore();

const activeNoteId = ref<string>();
const showConfirmationModal = ref(false);

const cancelDeleteNote = () => {
  activeNoteId.value = undefined;
  showConfirmationModal.value = false;
};

const confirmDeleteNote = (id: string) => {
  activeNoteId.value = id;
  showConfirmationModal.value = true;
};

const deleteNote = () => {
  if (activeNoteId.value) {
    notesStore.deleteNote(activeNoteId.value);
  }

  activeNoteId.value = undefined;
  showConfirmationModal.value = false;
};
</script>

<template>
  <div :class="$style.root">
    <div :class="$style.container">
      <h1 :class="$style.title">Заметки</h1>
      <button
        :class="$style.button"
        type="button"
        @click="navigateTo('/note/new')"
      >
        Новая заметка
      </button>
    </div>
    <div :class="$style.list">
      <NoteCard
        v-for="note of notesStore.notes"
        :key="note.id"
        :note="note"
        @edit="navigateTo(`/note/${note.id}`)"
        @delete="confirmDeleteNote(note.id)"
      />
    </div>
    <ConfirmationModal
      v-model="showConfirmationModal"
      @cancel="cancelDeleteNote"
      @confirm="deleteNote"
    >
      Удалить заметку?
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

.list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 599px) {
    grid-template-columns: repeat(1, 1fr);
  }

  @media (min-width: 600px) and (max-width: 767px) {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
