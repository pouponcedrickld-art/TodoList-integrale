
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



<template>
    <div class="add-todo">
        <input v-model="newTodo" placeholder="Ajouter une nouvelle tâche" />
        <button @click="addTodo">Ajouter</button>
    </div>
</template>


<style scoped>
.add-todo {
    display: flex;
    gap: 10px;
    margin-bottom: 24px;
}

.add-todo input {
    flex: 1;
    padding: 12px 14px;
    border-radius: 10px;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    color: var(--text-color);
    font-size: 0.95rem;
    transition: border 0.2s ease, box-shadow 0.2s ease;
}

.add-todo input:focus {
    outline: none;
    border-color: var(--text-color);
    box-shadow: 0 0 0 2px rgba(100, 100, 100, 0.1);
}

.add-todo button {
    padding: 12px 18px;
    border-radius: 10px;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    color: var(--text-color);
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s ease;
}

.add-todo button:hover {
    background: var(--text-color);
    color: var(--bg-color);
}
</style>