<script setup>
import { computed, ref, onMounted } from "vue";
import { useHomeStore } from "../../stores/home/best-stories";
import pinia from "../../stores/initPinia";
import ContaintLoader from "../../components/ContaintLoader.vue";

const props = defineProps({
  category: { type: String, required: true },
  accent: { type: String, default: "#1a1a1a" },
});

const p$home = useHomeStore(pinia);
const status = ref(false);

const filteredStories = computed(() => {
  const data = p$home.g$listBestStories.data || [];
  return data.filter((s) => s.category === props.category);
});

const init = async () => {
  status.value = false;
  try {
    await p$home.a$listBestStories();
  } catch (e) {
    console.error(e);
  } finally {
    setTimeout(() => {
      status.value = true;
    }, 600);
  }
};

onMounted(init);
</script>

<template>
  <div class="stories-page" :style="`--accent: ${accent}`">
    <!-- Skeleton loading -->
    <template v-if="!status">
      <div v-for="i in 3" :key="i" class="story-skeleton">
        <ContaintLoader :width="280" :height="190">
          <rect x="0" y="0" rx="6" ry="6" width="100%" height="100%" />
        </ContaintLoader>
        <div class="skeleton-text">
          <ContaintLoader :width="140" :height="11">
            <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
          </ContaintLoader>
          <ContaintLoader :width="460" :height="30" class="mt-3">
            <rect x="0" y="0" rx="4" ry="4" width="100%" height="100%" />
          </ContaintLoader>
          <ContaintLoader :width="540" :height="65" class="mt-3">
            <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
          </ContaintLoader>
          <ContaintLoader :width="120" :height="13" class="mt-4">
            <rect x="0" y="0" rx="3" ry="3" width="100%" height="100%" />
          </ContaintLoader>
        </div>
      </div>
    </template>

    <!-- Empty state -->
    <p v-else-if="filteredStories.length === 0" class="empty-state">
      No stories in this category yet. Check back soon.
    </p>

    <!-- Stories list -->
    <template v-else>
      <article
        v-for="(story, idx) in filteredStories"
        :key="story.id"
        class="story-item"
      >
        <!-- Index number -->
        <span class="story-index">{{ String(idx + 1).padStart(2, "0") }}</span>

        <!-- Image -->
        <a :href="`/story/${story.id}`" class="story-img-wrap">
          <img :src="story.img" :alt="story.title" class="story-img" />
        </a>

        <!-- Text content -->
        <div class="story-body">
          <p class="story-meta">
            <span>{{ story.date }}</span>
            <span class="meta-dot">·</span>
            <span>{{ story.read }} min read</span>
            <span class="meta-dot">·</span>
            <span>By {{ story.author }}</span>
          </p>

          <a :href="`/story/${story.id}`" class="story-title-link">
            <h2 class="story-title">{{ story.title }}</h2>
          </a>

          <p class="story-excerpt">{{ story.content.slice(0, 230) }}...</p>

          <a :href="`/story/${story.id}`" class="story-read-more">
            Continue reading →
          </a>
        </div>
      </article>
    </template>
  </div>
</template>

<style scoped>
.stories-page {
  padding: 2rem 1rem 5rem;
}

/* Skeleton */
.story-skeleton {
  display: flex;
  gap: 2rem;
  padding: 2.5rem 0;
  border-bottom: 1px solid #e5e7eb;
  align-items: flex-start;
}
.skeleton-text {
  display: flex;
  flex-direction: column;
  gap: 0;
  flex: 1;
}

/* Story item */
.story-item {
  display: grid;
  grid-template-columns: 2rem 280px 1fr;
  gap: 1.5rem 2rem;
  padding: 2.5rem 0;
  border-bottom: 1px solid #e5e7eb;
  align-items: start;
  transition: opacity 0.2s ease;
}
.story-item:first-of-type {
  border-top: 1px solid #e5e7eb;
}
.story-item:hover {
  opacity: 0.88;
}

/* Index number */
.story-index {
  font-family: monospace;
  font-size: 0.65rem;
  color: #d1d5db;
  letter-spacing: 0.05em;
  padding-top: 0.3rem;
}

/* Image */
.story-img-wrap {
  display: block;
  overflow: hidden;
  border-radius: 4px;
  flex-shrink: 0;
}
.story-img {
  width: 280px;
  height: 190px;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.4s ease;
}
.story-img-wrap:hover .story-img {
  transform: scale(1.04);
}

/* Body */
.story-body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.story-meta {
  font-size: 0.65rem;
  font-family: monospace;
  color: var(--accent);
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.meta-dot {
  color: #d1d5db;
}

.story-title-link {
  text-decoration: none;
}
.story-title {
  font-size: 1.45rem;
  line-height: 1.2;
  color: #111827;
  margin: 0;
  transition: opacity 0.2s ease;
}
.story-title-link:hover .story-title {
  opacity: 0.55;
}

.story-excerpt {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.65;
  margin: 0;
}

.story-read-more {
  font-size: 0.7rem;
  font-family: monospace;
  color: var(--accent);
  letter-spacing: 0.05em;
  text-decoration: none;
  margin-top: 0.25rem;
  display: inline-block;
  transition: opacity 0.2s ease;
}
.story-read-more:hover {
  opacity: 0.6;
}

.empty-state {
  padding: 4rem 0;
  text-align: center;
  color: #9ca3af;
  font-family: monospace;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
}

/* Mobile */
@media (max-width: 767px) {
  .story-item {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    gap: 1rem;
    padding: 2rem 0;
  }
  .story-index {
    display: none;
  }
  .story-img,
  .story-img-wrap {
    width: 100%;
    height: 200px;
  }
  .story-title {
    font-size: 1.15rem;
  }
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  .story-item {
    grid-template-columns: 2rem 220px 1fr;
    gap: 1rem 1.5rem;
  }
  .story-img {
    width: 220px;
    height: 160px;
  }
}
</style>
