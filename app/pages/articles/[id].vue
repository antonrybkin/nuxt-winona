<template>
  <div>
    <!-- Loading State -->
    <div v-if="pending" class="flex justify-center items-center min-h-[200px]">
      <div class="loading loading-spinner loading-lg"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-error">
      <div>
        <h3 class="font-bold">Error loading article</h3>
        <div class="text-xs">{{ error.message }}</div>
        <div class="mt-4">
          <NuxtLink to="/" class="btn btn-sm btn-outline">← Back to Articles</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Article Content -->
    <article v-else-if="data" class="max-w-4xl mx-auto">
      <!-- Back Navigation -->
      <div class="mb-6">
        <NuxtLink to="/" class="btn btn-sm btn-ghost">
          ← Back to Articles
        </NuxtLink>
      </div>

      <!-- Article Header -->
      <header class="mb-8">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">{{ data.title }}</h1>
        
        <div class="flex flex-wrap gap-4 text-sm text-base-content/70 mb-4">
          <div class="flex items-center gap-2">
            <span class="font-semibold">Published:</span>
            <time :datetime="data.datePublished">{{ formatDate(data.datePublished) }}</time>
          </div>
          
          <div v-if="data.dateModified !== data.datePublished" class="flex items-center gap-2">
            <span class="font-semibold">Updated:</span>
            <time :datetime="data.dateModified">{{ formatDate(data.dateModified) }}</time>
          </div>
        </div>

        <!-- Reviewer Info -->
        <div v-if="data.reviewer" class="bg-base-200 rounded-lg p-4 mb-6">
          <div class="flex items-center gap-3">
            <!-- <div class="avatar placeholder">
              <div class="bg-primary text-primary-content rounded-full w-12">
                <span class="text-lg">{{ data.reviewer.name.split(' ').map(n => n[0]).join('') }}</span>
              </div>
            </div> -->
            <div>
              <div class="font-semibold">{{ data.reviewer.name }}</div>
              <div class="text-sm text-base-content/70">
                {{ data.reviewer.credentials }} • {{ data.reviewer.affiliation }}
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Article Body -->
      <div class="prose prose-lg max-w-none" v-html="data.body"></div>

      <!-- Article Footer -->
      <footer class="mt-12 pt-8 border-t border-base-300">
        <div class="text-center">
          <NuxtLink to="/" class="btn btn-primary">
            ← Back to Articles
          </NuxtLink>
        </div>
      </footer>
    </article>
  </div>
</template>

<script setup lang="ts">
// Get route parameter
const route = useRoute()
const articleId = route.params.id as string

// Fetch data
const api = useApi()
const { formatDate } = useDate()

const { data, error, pending } = await useLazyAsyncData(
  `page-${articleId}`, 
  () => api.getPage(articleId)
)

// SEO Meta Tags
watch(data, (article) => {
  if (article) {
    useHead({
      title: article.seo?.title || article.title,
      meta: [
        {
          name: 'description',
          content: article.seo?.description || `Learn about ${article.title.toLowerCase()}`
        },
        {
          name: 'keywords',
          content: 'menopause, womens health, wellness, health guide'
        },
        {
          property: 'og:title',
          content: article.seo?.title || article.title
        },
        {
          property: 'og:description',
          content: article.seo?.description || `Learn about ${article.title.toLowerCase()}`
        },
        {
          property: 'og:type',
          content: 'article'
        },
        {
          property: 'article:published_time',
          content: article.datePublished
        },
        {
          property: 'article:modified_time',
          content: article.dateModified
        },
        {
          property: 'article:author',
          content: article.reviewer?.name || 'Winona Team'
        }
      ]
    })
  }
}, { immediate: true })

// Handle 404
if (error.value && (error.value as any).statusCode === 404) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Article not found'
  })
}
</script>

<style>
/* Custom prose styles for better readability */
.prose {
  color: oklch(var(--bc));
}

.prose h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: oklch(var(--bc));
}

.prose h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  color: oklch(var(--bc));
}

.prose p {
  margin-bottom: 1rem;
  line-height: 1.75;
}

.prose ul {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

.prose li {
  margin-bottom: 0.5rem;
}

.prose strong {
  font-weight: 600;
  color: oklch(var(--bc));
}
</style>
