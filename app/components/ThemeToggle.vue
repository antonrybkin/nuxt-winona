<template>
  <div class="flex items-center gap-2">
    <span class="text-sm">☀️</span>
    <input 
      type="checkbox" 
      class="toggle toggle-sm" 
      :checked="theme === 'dark'"
      @change="toggleTheme"
      aria-label="Toggle dark mode"
    />
    <span class="text-sm">🌙</span>
  </div>
</template>

<script setup lang="ts">
const { theme, toggleTheme } = useTheme()
</script>
