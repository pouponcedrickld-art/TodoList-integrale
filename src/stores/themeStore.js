import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: localStorage.getItem('theme') || 'light', // Valeur par défaut 'light'
  }),
  actions: {
    // Changer le thème
    toggleTheme() {
      if (this.theme === 'light') {
        this.theme = 'dark'
      } else {
        this.theme = 'light'
      }
      localStorage.setItem('theme', this.theme) // Sauvegarder le choix dans localStorage
      document.body.className = this.theme // Appliquer le thème sur le body
    },
  },
})