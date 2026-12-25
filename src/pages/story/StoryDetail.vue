<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  story: { type: Object, required: true },
  relatedStories: { type: Array, default: () => [] },
});

// Related stories carousel
const RELATED_SIZE = 3;
const relatedPage = ref(0);

const relatedChunks = computed(() => {
  const chunks = [];
  for (let i = 0; i < props.relatedStories.length; i += RELATED_SIZE) {
    chunks.push(props.relatedStories.slice(i, i + RELATED_SIZE));
  }
  return chunks;
});

const currentRelated = computed(() => relatedChunks.value[relatedPage.value] || []);
const totalRelatedPages = computed(() => relatedChunks.value.length);
const prevRelated = () => { if (relatedPage.value > 0) relatedPage.value--; };
const nextRelated = () => { if (relatedPage.value < totalRelatedPages.value - 1) relatedPage.value++; };
</script>

<template>
  <div class="story-detail">
    <!-- ══════════════════════════
         TOP — Split Hero
    ══════════════════════════ -->
    <section class="top-section">
      <!-- Left: Main Image + Caption -->
      <div class="main-image-col">
        <div class="main-img-wrap">
          <img :src="story.img" :alt="story.title" class="main-img" />
        </div>
        <p v-if="story.caption" class="image-caption">{{ story.caption }}</p>
      </div>

      <!-- Right: Meta + Title + Intro Paragraph -->
      <div class="story-intro-col">
        <div class="intro-meta">
          <span class="meta-author">BY {{ story.author.toUpperCase() }}</span>
          <span class="meta-dot">•</span>
          <span class="meta-time">{{ story.date }} — {{ story.read }} min read</span>
        </div>

        <h1 class="story-title">{{ story.title }}</h1>

        <p class="story-intro-text">{{ story.content }}</p>
      </div>
    </section>

    <!-- ══════════════════════════
         MIDDLE — Share & Content Flow
    ══════════════════════════ -->
    <section class="content-flow-section">
      <!-- Left: Share icons -->
      <div class="share-col">
        <h3 class="share-heading">Share this article</h3>
        <div class="social-icons">
          <a href="#" class="social-btn" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
            </svg>
          </a>
          <a href="#" class="social-btn" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
            </svg>
          </a>
          <a href="#" class="social-btn" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
            </svg>
          </a>
          <a href="#" class="social-btn" aria-label="Tumblr">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 12h-4v6a3 3 0 0 0 3 3h2v3h-2a6 6 0 0 1-6-6v-6H8V9a5.15 5.15 0 0 1 4-5h3v5h4v3z"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Right: Story sections flow -->
      <div class="sections-col">
        <div
          v-for="(sec, idx) in story.sections"
          :key="idx"
          class="story-section-block"
        >
          <h2 v-if="sec.heading" class="section-heading">{{ sec.heading }}</h2>
          
          <div class="section-content-wrap">
            <!-- If section has an image, place it left-aligned -->
            <div v-if="sec.img" class="section-image-wrap">
              <img :src="sec.img" :alt="sec.heading" class="section-side-img" />
              <p v-if="sec.caption" class="image-caption">{{ sec.caption }}</p>
            </div>
            
            <div class="section-text">
              <p
                v-for="(p, pIdx) in (sec.content || '').split('\n\n').filter(Boolean)"
                :key="pIdx"
                class="story-para"
              >
                {{ p }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════
         BOTTOM — Related Stories
    ══════════════════════════ -->
    <section v-if="relatedStories.length > 0" class="related-stories-section">
      <!-- Header -->
      <div class="related-header">
        <h2 class="related-title">READ MORE</h2>
        <a href="/" class="related-view-all">View all</a>
      </div>

      <!-- Arrows -->
      <div class="related-nav">
        <button
          class="rel-arrow"
          :disabled="relatedPage === 0"
          @click="prevRelated"
          aria-label="Previous page"
        >
          <img src="/public/icon/arrow-left.svg" alt="Previous" class="arrow-icon" />
        </button>
        <button
          class="rel-arrow"
          :disabled="relatedPage === totalRelatedPages - 1"
          @click="nextRelated"
          aria-label="Next page"
        >
          <img src="/public/icon/arrow-right.svg" alt="Next" class="arrow-icon" />
        </button>
      </div>

      <!-- Stories grid (3 columns) -->
      <div class="related-grid">
        <a
          v-for="rel in currentRelated"
          :key="rel.id"
          :href="`/story/${rel.id}`"
          class="rel-card"
        >
          <div class="rel-cover-wrap">
            <img :src="rel.img" :alt="rel.title" class="rel-cover" />
          </div>
          <div class="rel-meta">
            <span class="rel-meta-date">{{ rel.date }}</span>
            <span class="rel-meta-dot">•</span>
            <span class="rel-meta-read">{{ rel.read }} min read</span>
            <span class="rel-meta-author-wrap">
              <span class="rel-meta-dash">—</span>
              BY {{ rel.author.toUpperCase() }}
            </span>
          </div>
          <h3 class="rel-title">{{ rel.title }}</h3>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.story-detail {
  padding-bottom: 5rem;
}

/* ── Top section ────────────────────────── */
.top-section {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 3.5rem;
  padding: 3rem 0 2rem;
  align-items: start;
}

.main-image-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.main-img-wrap {
  overflow: hidden;
  border-radius: 4px;
}
.main-img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
}
.image-caption {
  font-size: 0.68rem;
  line-height: 1.4;
  color: #6b7280;
  margin: 0;
  font-family: monospace;
}

.story-intro-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.intro-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.65rem;
  font-family: monospace;
  letter-spacing: 0.08em;
  color: #6b7280;
}
.meta-dot {
  color: #d1d5db;
}
.story-title {
  font-size: clamp(2rem, 5vw, 3.2rem);
  line-height: 1.1;
  color: #111827;
  margin: 0;
  font-weight: 500;
  font-family: Georgia, serif;
}
.story-intro-text {
  font-size: 1.1rem;
  line-height: 1.75;
  color: #374151;
  font-family: Georgia, serif;
  margin: 0;
}

/* ── Middle section ─────────────────────── */
.content-flow-section {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 3.5rem;
  padding: 2rem 0 3.5rem;
}

.share-col {
  border-top: 1px solid #e5e7eb;
  padding-top: 1.5rem;
}
.share-heading {
  font-size: 0.65rem;
  font-family: monospace;
  letter-spacing: 0.1em;
  color: #9ca3af;
  margin: 0 0 1rem;
  text-transform: uppercase;
}
.social-icons {
  display: flex;
  gap: 0.5rem;
}
.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: #111827;
  color: #ffffff;
  border-radius: 2px;
  transition: opacity 0.2s;
}
.social-btn:hover {
  opacity: 0.8;
}
.social-btn svg {
  width: 16px;
  height: 16px;
}

.sections-col {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}
.story-section-block {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.section-heading {
  font-size: 1.8rem;
  font-family: Georgia, serif;
  color: #111827;
  margin: 0;
  font-weight: 500;
}
.section-content-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.section-image-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}
.section-side-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 4px;
}
.section-text {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.story-para {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #4b5563;
  margin: 0;
}

/* ── Related section ────────────────────── */
.related-stories-section {
  padding-top: 2.5rem;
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
  grid-template-columns: repeat(3, 1fr);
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
  border-radius: 4px;
}
.rel-cover {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}
.rel-card:hover .rel-cover { transform: scale(1.03); }

.rel-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.62rem;
  font-family: monospace;
  color: #6b7280;
  flex-wrap: wrap;
}
.rel-meta-dot {
  color: #d1d5db;
}
.rel-meta-author-wrap {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.rel-meta-dash {
  color: #e5e7eb;
}
.rel-title {
  font-size: 1.15rem;
  line-height: 1.35;
  color: #111827;
  font-family: Georgia, serif;
  margin: 0;
  font-weight: 500;
  transition: opacity 0.2s;
}
.rel-card:hover .rel-title { opacity: 0.55; }

/* ── Responsive ─────────────────────────── */
@media (max-width: 767px) {
  .top-section {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .main-img { aspect-ratio: 4 / 3; }
  .content-flow-section {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .share-col {
    padding-top: 1rem;
    border-bottom: 1px solid #e5e7eb;
    padding-bottom: 1.5rem;
  }
  .related-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .top-section { grid-template-columns: 260px 1fr; gap: 2rem; }
  .content-flow-section { grid-template-columns: 260px 1fr; gap: 2rem; }
  .related-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
