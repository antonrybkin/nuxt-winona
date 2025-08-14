<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation -->
    <div class="navbar bg-base-100 shadow-sm sticky top-0 z-10">
      <div class="navbar-start">
        <NuxtLink to="/" class="btn btn-ghost text-xl">
          Winona Articles
        </NuxtLink>
      </div>
      <div class="navbar-end">
        <ThemeToggle />
      </div>
    </div>

    <!-- Main Content -->
    <main class="flex-1 container mx-auto p-4">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer footer-center bg-base-200 text-base-content p-6">
      <div class="flex items-center gap-4">
        <p>© 2024 Winona. All rights reserved.</p>
        <ThemeToggle />
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
// Initialize theme on layout load
const { theme, setTheme } = useTheme()

// Apply theme on server-side rendering
useHead({
  htmlAttrs: {
    'data-theme': theme
  }
})
</script>