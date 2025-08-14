export default defineNuxtPlugin(() => {
  if (process.client) {
    const themeFromCookie = useCookie('theme', { default: () => 'light' })
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', themeFromCookie.value)
    
    // Watch for theme changes
    watch(themeFromCookie, (newTheme) => {
      document.documentElement.setAttribute('data-theme', newTheme)
    })
  }
})
