<script setup>
import { onMounted } from 'vue'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

// Appliquer le thème actuel au chargement
onMounted(() => {
  themeStore.applyTheme()
})
</script>

<template>
  <router-view />
</template>

<style>
/* Styles de base sont maintenant gérés par themes.css */
</style>