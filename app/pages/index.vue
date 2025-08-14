<template>
  <div>
    <!-- Hero Section -->
    <div class="hero bg-base-200 rounded-lg mb-8">
      <div class="hero-content text-center">
        <div class="max-w-md">
          <h1 class="text-4xl font-bold">Welcome to Winona Articles</h1>
          <p class="py-6">Discover comprehensive guides and insights on menopause and women's health.</p>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="pending" class="flex justify-center items-center min-h-[200px]">
      <div class="loading loading-spinner loading-lg"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-error">
      <div>
        <h3 class="font-bold">Error loading articles</h3>
        <div class="text-xs">{{ error.message }}</div>
      </div>
    </div>

    <!-- Articles List -->
    <div v-else>
      <h2 class="text-2xl font-bold mb-6">Latest Articles</h2>
      
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div 
          v-for="page in data" 
          :key="page.id"
          class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
        >
          <div class="card-body">
            <h3 class="card-title text-lg">{{ page.title }}</h3>
            <p class="text-sm text-base-content/70 mb-2">{{ page.seo.description }}</p>
            
            <div class="text-xs text-base-content/60 space-y-1">
              <div>Published: {{ formatDate(page.datePublished) }}</div>
              <div v-if="page.dateModified !== page.datePublished">
                Updated: {{ formatDate(page.dateModified) }}
              </div>
            </div>
            
            <div class="card-actions justify-end mt-4">
              <NuxtLink 
                :to="`/articles/${page.id}`" 
                class="btn btn-primary btn-sm"
              >
                Read Article
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <div v-if="!data?.length" class="text-center py-12">
        <div class="text-base-content/60">
          <div class="text-6xl mb-4">📚</div>
          <h3 class="text-xl font-semibold mb-2">No articles available</h3>
          <p>Check back soon for new content!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// SEO Meta Tags
useHead({
  title: 'Winona Articles - Menopause & Women\'s Health Guides',
  meta: [
    {
      name: 'description',
      content: 'Discover comprehensive guides and insights on menopause, women\'s health, and wellness. Expert-reviewed articles to help you navigate your health journey.'
    },
    {
      name: 'keywords',
      content: 'menopause, womens health, hot flashes, body odor, wellness, health guides'
    },
    {
      property: 'og:title',
      content: 'Winona Articles - Menopause & Women\'s Health Guides'
    },
    {
      property: 'og:description',
      content: 'Discover comprehensive guides and insights on menopause, women\'s health, and wellness. Expert-reviewed articles to help you navigate your health journey.'
    },
    {
      property: 'og:type',
      content: 'website'
    }
  ]
})

// Fetch data
const api = useApi()
const { formatDate } = useDate()

const { data, error, pending } = await useLazyAsyncData('pages', () => api.getPages())
</script>