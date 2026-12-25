import { ref, computed } from "vue";
import { defineStore, acceptHMRUpdate } from "pinia";
import * as sv$books from "../../services/home/books";

export const useBooksStore = defineStore("books", () => {
  // state
  const listBooks = ref({ status: null, data: [] });

  // getters
  const g$listBooks = computed(() => listBooks.value);

  // actions
  const a$listBooks = async () => {
    try {
      listBooks.value.status = null;
      const { status, data } = await sv$books.listBooks();
      listBooks.value = { status, data };
    } catch (error) {
      listBooks.value = { status: false, data: [] };
      throw error?.message ?? error;
    }
  };

  return { g$listBooks, a$listBooks };
});

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useBooksStore, import.meta.hot));

export default useBooksStore;
