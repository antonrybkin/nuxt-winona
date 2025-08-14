<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-primary mb-4">404</h1>
      <h2 class="text-3xl font-bold mb-4">Page Not Found</h2>
      <p class="text-lg text-base-content/70 mb-8 max-w-md">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>
      <NuxtLink to="/" class="btn btn-primary">
        ← Back to Articles
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: '404 - Page Not Found | Winona Articles',
  meta: [
    {
      name: 'description',
      content: 'The page you are looking for was not found.'
    }
  ]
})
</script>
