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

</style>