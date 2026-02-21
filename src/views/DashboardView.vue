<template>
    <div class="dashboard">
        <div class="header">
            <h1>Mes Tâches</h1>
            <button @click="logout" class="logout-btn">Déconnexion</button>
        </div>
        
        <AddTodo />

        <ul class="todo-list">
            <li v-for="todo in activeTodos" :key="todo.id" :class="{ completed: todo.completed }">
                <input type="checkbox" :checked="todo.completed" @change="todoStore.toggleComplete(todo.id)" />
                
                <span v-if="editingId !== todo.id" @dblclick="startEdit(todo)">{{ todo.title }}</span>
                <input v-else 
                    v-model="editTitle" 
                    @blur="saveEdit(todo.id)" 
                    @keyup.enter="saveEdit(todo.id)" 
                    autoFocus 
                />

                <button @click="confirmDelete(todo)" class="delete-btn">🗑️</button>
            </li>
        </ul>

        <div class="links">
            <router-link to="/trash">Voir la corbeille 🗑️</router-link>
        </div>

        <ConfirmModal 
            :isOpen="showModal"
            title="Supprimer la tâche ?"
            message="Voulez-vous vraiment déplacer cette tâche vers la corbeille ?"
            @confirm="executeDelete"
            @cancel="showModal = false"
        />
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import AddTodo from '@/components/AddTodo.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'

const todoStore = useTodoStore()
const authStore = useAuthStore()
const router = useRouter()

const activeTodos = computed(() => todoStore.todos.filter(t => !t.deleted))

// Gestion de l'édition
const editingId = ref(null)
const editTitle = ref('')

const startEdit = (todo) => {
    editingId.value = todo.id
    editTitle.value = todo.title
}

const saveEdit = (id) => {
    if (editTitle.value.trim()) {
        todoStore.updateTodo(id, editTitle.value)
    }
    editingId.value = null
}

// Gestion de la modale de suppression
const showModal = ref(false)
const todoToDelete = ref(null)

const confirmDelete = (todo) => {
    todoToDelete.value = todo
    showModal.value = true
}

const executeDelete = () => {
    if (todoToDelete.value) {
        todoStore.deleteTodo(todoToDelete.value.id)
        showModal.value = false
        todoToDelete.value = null
    }
}

const logout = () => {
    authStore.logout()
    router.push('/login')
}
</script>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: center; }
.todo-list { list-style: none; padding: 0; }
.todo-list li { display: flex; align-items: center; gap: 10px; padding: 10px; border-bottom: 1px solid #eee; }
.completed span { text-decoration: line-through; color: gray; }
.delete-btn { margin-left: auto; background: none; border: none; cursor: pointer; font-size: 1.2rem; }
.links { margin-top: 20px; text-align: center; }
</style>