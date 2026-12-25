<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  book: { type: Object, required: true },
  relatedBooks: { type: Array, default: () => [] },
});

// Related books carousel
const RELATED_SIZE = 4;
const relatedPage = ref(0);

const relatedChunks = computed(() => {
  const chunks = [];
  for (let i = 0; i < props.relatedBooks.length; i += RELATED_SIZE) {
    chunks.push(props.relatedBooks.slice(i, i + RELATED_SIZE));
  }
  return chunks;
});
const currentRelated = computed(() => relatedChunks.value[relatedPage.value] || []);
const totalRelatedPages = computed(() => relatedChunks.value.length);
const prevRelated = () => { if (relatedPage.value > 0) relatedPage.value--; };
const nextRelated = () => { if (relatedPage.value < totalRelatedPages.value - 1) relatedPage.value++; };

// Content split into paragraphs
const paragraphs = computed(() =>
  (props.book.content || "").split("\n\n").filter(Boolean)
);
</script>

<template>
  <div class="book-detail">

    <!-- ══════════════════════════
         TOP — Cover + Info
    ══════════════════════════ -->
    <section class="top-section">
      <!-- Left: Cover -->
      <div class="cover-col">
        <div class="cover-wrap">
          <img :src="book.img" :alt="book.title" class="cover-img" />
          <div class="cover-spine"></div>
        </div>
      </div>

      <!-- Right: Info -->
      <div class="info-col">
        <h1 class="book-title">{{ book.title }}</h1>

        <p class="book-author-line">
          <span class="author-dash">—</span>
          BY {{ book.author.toUpperCase() }}
        </p>

        <!-- Price -->
        <div class="price-row">
          <span class="price-current">${{ book.price.toFixed(2) }}</span>
          <span v-if="book.originalPrice" class="price-original">
            ${{ book.originalPrice.toFixed(2) }}
          </span>
        </div>

        <!-- Buy button -->
        <a href="#" class="btn-shop">Shop now</a>

        <!-- Description -->
        <div class="description">
          <h2 class="desc-heading">Description</h2>
          <p
            v-for="(para, i) in paragraphs"
            :key="i"
            class="desc-para"
          >{{ para }}</p>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════
         MIDDLE — Details + Author
    ══════════════════════════ -->
    <section class="middle-section">
      <!-- Product Details -->
      <div class="details-col">
        <h2 class="section-heading">Product Details</h2>
        <dl class="details-list">
          <div class="detail-row">
            <dt>Price:</dt>
            <dd>
              <span class="price-current-sm">${{ book.price.toFixed(2) }}</span>
              <span v-if="book.originalPrice" class="price-original-sm">
                ${{ book.originalPrice.toFixed(2) }}
              </span>
            </dd>
          </div>
          <div class="detail-row">
            <dt>Publisher:</dt>
            <dd>{{ book.publisher }}</dd>
          </div>
          <div class="detail-row">
            <dt>Publish Date:</dt>
            <dd>{{ book.publishDate }}</dd>
          </div>
          <div class="detail-row">
            <dt>Pages:</dt>
            <dd>{{ book.pages }}</dd>
          </div>
          <div class="detail-row">
            <dt>Languages:</dt>
            <dd>{{ book.language }}</dd>
          </div>
          <div class="detail-row">
            <dt>Type:</dt>
            <dd>{{ book.type }}</dd>
          </div>
        </dl>
      </div>

      <!-- About the Author -->
      <div class="author-col">
        <h2 class="section-heading">About the Author</h2>
        <p class="author-bio">{{ book.authorBio }}</p>
      </div>
    </section>

    <!-- ══════════════════════════
         BOTTOM — Related Books
    ══════════════════════════ -->
    <section v-if="relatedBooks.length > 0" class="related-section">

      <!-- Header -->
      <div class="related-header">
        <h2 class="related-title">MORE RELATED BOOKS</h2>
        <a href="/books" class="related-view-all">View all</a>
      </div>

      <!-- Arrows -->
      <div class="related-nav">
        <button
          class="rel-arrow"
          :disabled="relatedPage === 0"
          @click="prevRelated"
        >
          <img src="/public/icon/arrow-left.svg" alt="Previous" class="arrow-icon" />
        </button>
        <button
          class="rel-arrow"
          :disabled="relatedPage === totalRelatedPages - 1"
          @click="nextRelated"
        >
          <img src="/public/icon/arrow-right.svg" alt="Next" class="arrow-icon" />
        </button>
      </div>

      <!-- Books grid -->
      <div class="related-grid">
        <a
          v-for="rel in currentRelated"
          :key="rel.id"
          :href="`/books/${rel.id}`"
          class="rel-card"
        >
          <div class="rel-cover-wrap">
            <img :src="rel.img" :alt="rel.title" class="rel-cover" />
          </div>
          <h3 class="rel-title">{{ rel.title }}</h3>
          <p class="rel-author">BY {{ rel.author.toUpperCase() }}</p>
        </a>
      </div>

    </section>
  </div>
</template>

<style scoped>
.book-detail {
  padding-bottom: 5rem;
}

/* ── Top section ────────────────────────── */
.top-section {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 3.5rem;
  padding: 3rem 0 3.5rem;
  border-bottom: 1px solid #e5e7eb;
  align-items: start;
}

/* Cover */
.cover-wrap {
  position: relative;
  display: inline-block;
  box-shadow: 5px 8px 24px rgba(0,0,0,0.18), -4px 0 10px rgba(0,0,0,0.08);
  border-radius: 2px 6px 6px 2px;
}
.cover-img {
  width: 260px;
  height: 360px;
  object-fit: cover;
  object-position: center;
  display: block;
  border-radius: 2px 6px 6px 2px;
}
.cover-spine {
  position: absolute;
  left: 0;
  top: 0;
  width: 14px;
  height: 100%;
  background: linear-gradient(to right, rgba(0,0,0,0.3), transparent);
  border-radius: 2px 0 0 2px;
}

/* Info */
.info-col {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding-top: 0.5rem;
}
.book-title {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  line-height: 1.15;
  color: #111827;
  margin: 0;
}
.book-author-line {
  font-size: 0.7rem;
  font-family: monospace;
  letter-spacing: 0.1em;
  color: #6b7280;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
}
.author-dash {
  color: #d1d5db;
}
.price-row {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin: 0.25rem 0;
}
.price-current {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.02em;
}
.price-original {
  font-size: 1rem;
  color: #9ca3af;
  text-decoration: line-through;
}
.btn-shop {
  display: inline-block;
  padding: 0.65rem 2rem;
  border: 1px solid #374151;
  font-size: 0.75rem;
  font-family: monospace;
  letter-spacing: 0.08em;
  color: #111827;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
  align-self: flex-start;
}
.btn-shop:hover {
  background: #111827;
  color: #fff;
}
.description {
  margin-top: 0.75rem;
}
.desc-heading {
  font-size: 1.2rem;
  color: #111827;
  margin: 0 0 0.75rem;
  font-weight: 600;
}
.desc-para {
  font-size: 0.875rem;
  color: #4b5563;
  line-height: 1.75;
  margin: 0 0 0.75rem;
}

/* ── Middle section ─────────────────────── */
.middle-section {
  display: grid;
  grid-template-columns: 290px 1fr;
  gap: 1.5rem;
  padding: 2.5rem 0;
  border-bottom: 1px solid #e5e7eb;
}
.section-heading {
  font-size: 1.1rem;
  color: #111827;
  margin: 0 0 1.25rem;
  font-weight: 600;
}

/* Product details table */
.details-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.detail-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 0.5rem;
  font-size: 0.8rem;
}
.detail-row dt {
  color: #9ca3af;
  font-family: monospace;
}
.detail-row dd {
  color: #111827;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.price-current-sm {
  font-weight: 600;
  color: #111827;
}
.price-original-sm {
  color: #9ca3af;
  text-decoration: line-through;
  font-size: 0.75rem;
}

/* Author bio */
.author-bio {
  font-size: 0.875rem;
  color: #4b5563;
  line-height: 1.75;
  margin: 0;
}

/* ── Related section ────────────────────── */
.related-section {
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}
.related-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}
.related-title {
  font-size: 0.75rem;
  font-family: monospace;
  letter-spacing: 0.14em;
  color: #111827;
  margin: 0;
  font-weight: 700;
}
.related-view-all {
  font-size: 0.65rem;
  font-family: monospace;
  letter-spacing: 0.06em;
  color: #374151;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.2s;
}
.related-view-all:hover { opacity: 0.55; }

.related-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem 0;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 1.5rem;
}
.rel-arrow {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.2rem;
  line-height: 1;
  transition: opacity 0.2s;
  display: flex;
  align-items: center;
}
.arrow-icon {
  width: 24px;
  height: 24px;
  display: block;
}
.rel-arrow:disabled { opacity: 0.2; cursor: not-allowed; }
.rel-arrow:not(:disabled):hover { opacity: 0.45; }

.related-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem 1.5rem;
}
.rel-card {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  text-decoration: none;
}
.rel-cover-wrap {
  overflow: hidden;
}
.rel-cover {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.35s ease;
}
.rel-card:hover .rel-cover { transform: scale(1.03); }

.rel-title {
  font-size: 0.92rem;
  line-height: 1.3;
  color: #111827;
  margin: 0.3rem 0 0;
  transition: opacity 0.2s;
}
.rel-card:hover .rel-title { opacity: 0.55; }
.rel-author {
  font-size: 0.58rem;
  font-family: monospace;
  letter-spacing: 0.08em;
  color: #9ca3af;
  margin: 0;
}

/* ── Responsive ─────────────────────────── */
@media (max-width: 767px) {
  .top-section {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .cover-img { width: 100%; height: auto; max-height: 320px; }
  .cover-wrap { width: 100%; }
  .middle-section {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .top-section { grid-template-columns: 220px 1fr; gap: 2rem; }
  .cover-img { width: 220px; height: 305px; }
  .related-grid { grid-template-columns: repeat(3, 1fr); }
}
</style>
