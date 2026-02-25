

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from 'vue-toastification'

const username = ref('')
const password = ref('')
const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const handleLogin = () => {
    if (authStore.login(username.value, password.value)) {
        toast.success(`Bienvenue ${username.value} !`)
        router.push('/')
    } else {
        toast.error("Veuillez entrer un nom d'utilisateur valide.")
    }
}
</script>


<template>
    <div class="login-page">
        <h1>Connexion</h1>
        <form @submit.prevent="handleLogin" class="login-form">
            <input v-model="username" placeholder="Nom d'utilisateur" required />
            <input type="password" v-model="password" placeholder="Mot de passe "  required />
            <button type="submit">Se connecter</button>
        </form>
    </div>
</template>


<style scoped>
.login-page {
    max-width: 400px;
    margin: 50px auto;
    text-align: center;
}
.login-form {
    display: flex;
    flex-direction: column;
    gap: 15px;
}
input, button {
    padding: 10px;
    font-size: 1rem;
}
button { background-color: #42b983; color: white; border: none; cursor: pointer; }
</style>