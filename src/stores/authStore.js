import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user')) || null,
    }),
    getters: {
        isAuthenticated: (state) => !!state.user,
    },
    actions: {
        login(username, password) {
            // Simulation : on accepte si le username n'est pas vide
            if (username && username.trim() !== '') {
                this.user = { username }
                localStorage.setItem('user', JSON.stringify(this.user))
                return true
            }
            return false
        },
        logout() {
            this.user = null
            localStorage.removeItem('user')
        }
    }
})