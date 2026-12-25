<script setup>
import { computed, ref, onMounted } from "vue";
import { useBooksStore } from "../../stores/home/books";
import pinia from "../../stores/initPinia";
import ContaintLoader from "../../components/ContaintLoader.vue";

const p$books = useBooksStore(pinia);
const status = ref(false);
const activeTab = ref("View All");
const carouselPage = ref(0);
const visibleCount = ref(5);

const CAROUSEL_SIZE = 4;

const allBooks = computed(() => p$books.g$listBooks.data || []);

// ── Fixed filter tabs ────────────────────────────
const TABS = ["View All", "Fiction", "Self-improvement", "Business & Science"];

// ── Bestsellers carousel ──────────────────────
const carouselChunks = computed(() => {
  const chunks = [];
  for (let i = 0; i < allBooks.value.length; i += CAROUSEL_SIZE) {
    chunks.push(allBooks.value.slice(i, i + CAROUSEL_SIZE));
  }
  return chunks;
});
const currentSlide = computed(() => carouselChunks.value[carouselPage.value] || []);
const totalSlides = computed(() => carouselChunks.value.length);
const prevSlide = () => { if (carouselPage.value > 0) carouselPage.value--; };
const nextSlide = () => { if (carouselPage.value < totalSlides.value - 1) carouselPage.value++; };



// ── Filtered + paginated list ─────────────────
const filteredList = computed(() => {
  if (activeTab.value === "View All") return allBooks.value;
  return allBooks.value.filter((b) => b.category === activeTab.value);
});
const visibleList = computed(() => filteredList.value.slice(0, visibleCount.value));
const hasMore = computed(() => visibleCount.value < filteredList.value.length);

const setTab = (tab) => {
  activeTab.value = tab;
  visibleCount.value = 5;
};
const showMore = () => { visibleCount.value += 5; };

const init = async () => {
  status.value = false;
  try {
    await p$books.a$listBooks();
  } catch (e) {
    console.error(e);
  } finally {
    setTimeout(() => { status.value = true; }, 600);
  }
};

onMounted(init);
</script>

<template>
  <div class="books-page">

    <!-- ══════════════════════════════════════
         BESTSELLERS CAROUSEL
    ══════════════════════════════════════ -->
    <section class="bestsellers">

      <!-- Header row -->
      <div class="bestsellers-header">
        <div class="bs-nav">
          <button class="arrow-btn" :disabled="carouselPage === 0" @click="prevSlide">
            &#8592;
          </button>
          <span class="bs-title">BESTSELLERS OF THE MONTH</span>
          <button class="arrow-btn" :disabled="carouselPage === totalSlides - 1" @click="nextSlide">
            &#8594;
          </button>
        </div>
        <a href="#" class="view-all-link">View All</a>
      </div>

      <!-- Books grid -->
      <div class="bs-grid">
        <!-- skeleton -->
        <template v-if="!status">
          <div v-for="i in 4" :key="i" class="bs-card-skel">
            <ContaintLoader :width="155" :height="210">
              <rect x="0" y="0" rx="4" ry="4" width="100%" height="100%" />
            </ContaintLoader>
            <ContaintLoader :width="155" :height="14" class="mt-3">
              <rect x="0" y="0" rx="3" ry="3" width="80%" height="100%" />
            </ContaintLoader>
            <ContaintLoader :width="100" :height="11" class="mt-2">
              <rect x="0" y="0" rx="3" ry="3" width="60%" height="100%" />
            </ContaintLoader>
            <ContaintLoader :width="155" :height="34" class="mt-3">
              <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
            </ContaintLoader>
          </div>
        </template>

        <!-- actual books -->
        <template v-else>
          <div v-for="book in currentSlide" :key="book.id" class="bs-card">
            <a :href="`/books/${book.id}`" class="bs-img-link">
              <img :src="book.img" :alt="book.title" class="bs-img" />
            </a>
            <h3 class="bs-book-title">{{ book.title.slice(0, 40) }}{{ book.title.length > 40 ? '…' : '' }}</h3>
            <p class="bs-book-author">BY {{ book.author.toUpperCase() }}</p>
            <a :href="`/books/${book.id}`" class="btn-buy">
              Buy for ${{ book.price.toFixed(2) }}
            </a>
          </div>
        </template>
      </div>
    </section>

    <!-- ══════════════════════════════════════
         FILTER TABS
    ══════════════════════════════════════ -->
    <div class="tabs-bar">
      <button
        v-for="tab in TABS"
        :key="tab"
        class="tab-btn"
        :class="{ active: activeTab === tab }"
        @click="setTab(tab)"
      >
        {{ tab }}
      </button>
    </div>

    <!-- ══════════════════════════════════════
         BOOKS LIST
    ══════════════════════════════════════ -->
    <section class="books-list">
      <!-- skeleton -->
      <template v-if="!status">
        <div v-for="i in 3" :key="i" class="list-item-skel">
          <ContaintLoader :width="140" :height="200">
            <rect x="0" y="0" rx="4" ry="4" width="100%" height="100%" />
          </ContaintLoader>
          <div class="list-skel-text">
            <ContaintLoader :width="100" :height="11">
              <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
            </ContaintLoader>
            <ContaintLoader :width="380" :height="28" class="mt-2">
              <rect x="0" y="0" rx="4" ry="4" width="100%" height="100%" />
            </ContaintLoader>
            <ContaintLoader :width="500" :height="60" class="mt-3">
              <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
            </ContaintLoader>
            <ContaintLoader :width="80" :height="28" class="mt-4">
              <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
            </ContaintLoader>
          </div>
        </div>
      </template>

      <template v-else>
        <p v-if="filteredList.length === 0" class="empty-msg">
          No books in this category yet.
        </p>

        <article
          v-for="book in visibleList"
          :key="book.id"
          class="list-item"
        >
          <!-- Cover -->
          <a :href="`/books/${book.id}`" class="list-img-link">
            <img :src="book.img" :alt="book.title" class="list-img" />
          </a>

          <!-- Content -->
          <div class="list-content">
            <p class="list-author">BY {{ book.author.toUpperCase() }}</p>
            <a :href="`/books/${book.id}`" class="list-title-link">
              <h2 class="list-title">{{ book.title }}</h2>
            </a>
            <p class="list-excerpt">{{ book.content.slice(0, 280) }}...</p>
            <p class="list-price">${{ book.price.toFixed(2) }}</p>
            <a :href="`/books/${book.id}`" class="btn-shop">Shop now</a>
          </div>
        </article>
      </template>
    </section>

    <!-- ══════════════════════════════════════
         SHOW MORE
    ══════════════════════════════════════ -->
    <div v-if="status && hasMore" class="show-more-wrap">
      <button class="btn-show-more" @click="showMore">Show more</button>
    </div>

  </div>
</template>

<style scoped>
.books-page {
  padding: 2rem 0 5rem;
}

/* ── Bestsellers ──────────────────────────────── */
.bestsellers {
  padding-bottom: 2rem;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 0;
}

.bestsellers-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}
.bs-nav {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.bs-title {
  font-size: 0.65rem;
  font-family: monospace;
  letter-spacing: 0.12em;
  color: #374151;
}
.arrow-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  color: #374151;
  padding: 0.2rem 0.3rem;
  line-height: 1;
  transition: opacity 0.2s;
}
.arrow-btn:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}
.arrow-btn:not(:disabled):hover {
  opacity: 0.55;
}
.view-all-link {
  font-size: 0.65rem;
  font-family: monospace;
  letter-spacing: 0.08em;
  color: #6b7280;
  text-decoration: none;
  transition: opacity 0.2s;
}
.view-all-link:hover {
  opacity: 0.6;
}

.bs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}
.bs-card,
.bs-card-skel {
  display: flex;
  flex-direction: column;
}
.bs-img-link {
  display: block;
  overflow: hidden;
}
.bs-img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.35s ease;
}
.bs-img-link:hover .bs-img {
  transform: scale(1.03);
}
.bs-book-title {
  font-size: 0.85rem;
  line-height: 1.3;
  color: #111827;
  margin: 0.75rem 0 0.2rem;
}
.bs-book-author {
  font-size: 0.55rem;
  font-family: monospace;
  letter-spacing: 0.08em;
  color: #9ca3af;
  margin: 0 0 0.75rem;
}
.btn-buy {
  display: block;
  width: 100%;
  padding: 0.5rem 0;
  border: 1px solid #d1d5db;
  text-align: center;
  font-size: 0.7rem;
  font-family: monospace;
  letter-spacing: 0.06em;
  color: #111827;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
  margin-top: auto;
}
.btn-buy:hover {
  background: #111827;
  color: #fff;
}

/* ── Filter tabs ──────────────────────────────── */
.tabs-bar {
  display: flex;
  align-items: center;
  gap: 0;
  border-bottom: 1px solid #e5e7eb;
  overflow-x: auto;
  scrollbar-width: none;
  margin: 0;
}
.tabs-bar::-webkit-scrollbar { display: none; }

.tab-btn {
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 0.9rem 1.25rem;
  font-size: 0.75rem;
  font-family: monospace;
  letter-spacing: 0.06em;
  color: #6b7280;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s, border-color 0.2s;
  margin-bottom: -1px;
}
.tab-btn:hover {
  color: #111827;
}
.tab-btn.active {
  color: #111827;
  font-weight: 600;
  border-bottom-color: #111827;
}

/* ── Books list ───────────────────────────────── */
.books-list {
  display: flex;
  flex-direction: column;
}

/* skeleton */
.list-item-skel {
  display: flex;
  gap: 2rem;
  padding: 2rem 0;
  border-bottom: 1px solid #e5e7eb;
  align-items: flex-start;
}
.list-skel-text {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* actual list item */
.list-item {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 2rem;
  padding: 2rem 0;
  border-bottom: 1px solid #e5e7eb;
  align-items: start;
}
.list-img-link {
  display: block;
  overflow: hidden;
  flex-shrink: 0;
}
.list-img {
  width: 140px;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.35s ease;
}
.list-img-link:hover .list-img {
  transform: scale(1.03);
}

.list-content {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.list-author {
  font-size: 0.6rem;
  font-family: monospace;
  letter-spacing: 0.1em;
  color: #9ca3af;
  margin: 0;
}
.list-title-link {
  text-decoration: none;
}
.list-title {
  font-size: clamp(1.1rem, 2.5vw, 1.6rem);
  line-height: 1.2;
  color: #111827;
  margin: 0;
  transition: opacity 0.2s;
}
.list-title-link:hover .list-title {
  opacity: 0.55;
}
.list-excerpt {
  font-size: 0.82rem;
  color: #6b7280;
  line-height: 1.65;
  margin: 0.25rem 0;
}
.list-price {
  font-size: 1.35rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.01em;
  margin: 0.25rem 0 0;
}
.btn-shop {
  display: inline-block;
  padding: 0.5rem 1.5rem;
  border: 1px solid #d1d5db;
  font-size: 0.7rem;
  font-family: monospace;
  letter-spacing: 0.06em;
  color: #111827;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
  align-self: flex-start;
  margin-top: 0.25rem;
}
.btn-shop:hover {
  background: #111827;
  color: #fff;
}

.empty-msg {
  padding: 3rem 0;
  text-align: center;
  font-size: 0.8rem;
  font-family: monospace;
  color: #9ca3af;
  letter-spacing: 0.05em;
}

/* ── Show more ────────────────────────────────── */
.show-more-wrap {
  padding: 2.5rem 0 0;
  display: flex;
  justify-content: center;
  border-top: 1px solid #e5e7eb;
}
.btn-show-more {
  padding: 0.65rem 3rem;
  border: 1px solid #d1d5db;
  background: none;
  font-size: 0.72rem;
  font-family: monospace;
  letter-spacing: 0.08em;
  color: #374151;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.btn-show-more:hover {
  background: #111827;
  color: #fff;
}

/* ── Responsive ───────────────────────────────── */
@media (max-width: 767px) {
  .bs-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  .list-item {
    grid-template-columns: 100px 1fr;
    gap: 1rem;
    padding: 1.5rem 0;
  }
  .list-img {
    width: 100px;
  }
  .list-title {
    font-size: 1rem;
  }
  .list-price {
    font-size: 1.1rem;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .bs-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
