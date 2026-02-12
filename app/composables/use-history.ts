import { reactive } from "vue";
import type { Note } from "~/stores/notes";

export function useHistory(note: Ref<Note>) {
  const history = reactive({
    past: [] as Note[],
    future: [] as Note[],
  });

  const clone = (note: Note) => JSON.parse(JSON.stringify(note));

  const push = () => {
    history.past.push(clone(note.value));
    history.future = [];
  };

  const undo = () => {
    if (!history.past.length) return;
    history.future.push(clone(note.value));
    note.value = history.past.pop()!;
  };

  const redo = () => {
    if (!history.future.length) return;
    history.past.push(clone(note.value));
    note.value = history.future.pop()!;
  };

  return {
    history,
    push,
    undo,
    redo,
  };
}
