<script setup>
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

// Accéder au thème actuel
const theme = themeStore.theme

// Bascule entre les modes
const toggleTheme = () => {
    themeStore.toggleTheme()
}
</script>

<template>
    <button @click="toggleTheme">
        Switch to {{ theme === 'light' ? 'dark' : 'light' }} mode
    </button>
</template>