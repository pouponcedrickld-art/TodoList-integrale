<template>
    <div class="trash-page">
        <h1>Corbeille</h1>
        <div v-if="deletedTodos.length === 0">La corbeille est vide.</div>
        
        <ul class="todo-list">
            <li v-for="todo in deletedTodos" :key="todo.id">
                <span>{{ todo.title }}</span>
                <div class="actions">
                    <button @click="todoStore.restoreTodo(todo.id)" class="restore-btn">Restaurer</button>
                    <button @click="confirmDelete(todo)" class="delete-forever-btn">Supprimer définitivement</button>
                </div>
            </li>
        </ul>

        <div class="links">
            <router-link to="/">Retour à la liste</router-link>
        </div>
        <ConfirmModal 
            :isOpen="showModal"
            title="Suppression définitive"
            message="Cette action est irréversible. Êtes-vous sûr ?"
            @confirm="executeDelete"
            @cancel="showModal = false"
        />
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import ConfirmModal from '@/components/ConfirmModal.vue'

const todoStore = useTodoStore()
const deletedTodos = computed(() => todoStore.todos.filter(t => t.deleted))

const showModal = ref(false)
const todoToDelete = ref(null)

const confirmDelete = (todo) => {
    todoToDelete.value = todo
    showModal.value = true
}

const executeDelete = () => {
    if (todoToDelete.value) {
        todoStore.removeTodoForever(todoToDelete.value.id)
        showModal.value = false
        todoToDelete.value = null
    }
}
</script>

<style scoped>
.todo-list { list-style: none; padding: 0; }
.todo-list li { display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #eee; }
.actions { display: flex; gap: 10px; }
button { padding: 5px 10px; border: none; border-radius: 4px; cursor: pointer; color: white; }
.restore-btn { background-color: #42b983; }
.delete-forever-btn { background-color: #dc3545; }
.links { margin-top: 20px; text-align: center; }
</style>

