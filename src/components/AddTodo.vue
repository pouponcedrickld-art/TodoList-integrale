<template>
    <div class="add-todo">
        <input v-model="newTodo" placeholder="Ajouter une nouvelle tâche" />
        <button @click="addTodo">Ajouter</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import { useToast } from 'vue-toastification'

const newTodo = ref('')
const store = useTodoStore()

// Accès à vue-toastification
const toast = useToast()

const addTodo = () => {
    if (newTodo.value.trim() !== '') {
        store.addTodo(newTodo.value)  // Ajouter la tâche au store
        toast.success('Tâche ajoutée avec succès !') // Afficher notification
        newTodo.value = '' // Réinitialiser le champ
    } else {
        toast.error('Le titre de la tâche ne peut pas être vide !') // Afficher une notification d'erreur
    }
}
</script>