<script setup>
import { onMounted } from 'vue'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

// Appliquer le thème actuel au chargement
onMounted(() => {
  document.body.classList.add(themeStore.theme)
})
</script>

<template>
  <router-view />
</template>