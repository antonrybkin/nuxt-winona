export const useTheme = () => {
  const theme = useCookie('theme', {
    default: () => 'light',
    maxAge: 60 * 60 * 24 * 365 // 1 year
  })

  const setTheme = (newTheme: string) => {
    theme.value = newTheme
    if (process.client) {
      document.documentElement.setAttribute('data-theme', newTheme)
    }
  }

  const toggleTheme = () => {
    const newTheme = theme.value === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  // Initialize theme on client side
  if (process.client) {
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  return {
    theme: readonly(theme),
    setTheme,
    toggleTheme
  }
}
