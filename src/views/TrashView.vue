<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import { useToast } from 'vue-toastification'
import ConfirmModal from '@/components/ConfirmModal.vue'

const todoStore = useTodoStore()
const toast = useToast()
const deletedTodos = computed(() => todoStore.todos.filter(t => t.deleted))

const filterText = ref('')
const filteredDeletedTodos = computed(() => {
    return deletedTodos.value.filter(t => t.title.toLowerCase().includes(filterText.value.toLowerCase()))
})

const showModal = ref(false)
const todoToDelete = ref(null)
const isEmptyTrashAction = ref(false)

const modalTitle = computed(() => isEmptyTrashAction.value ? "Vider la corbeille" : "Suppression définitive")
const modalMessage = computed(() => isEmptyTrashAction.value ? "Toutes les tâches seront supprimées définitivement. Continuer ?" : "Cette action est irréversible. Êtes-vous sûr ?")

const confirmDelete = (todo) => {
    isEmptyTrashAction.value = false
    todoToDelete.value = todo
    showModal.value = true
}

const confirmEmptyTrash = () => {
    isEmptyTrashAction.value = true
    showModal.value = true
}

const restoreTodo = (id) => {
    const restoredTodo = todoStore.restoreTodo(id)
    if (restoredTodo) {
        toast.success(`Tâche "${restoredTodo.title}" restaurée avec succès!`)
    }
}

const executeDelete = () => {
    if (isEmptyTrashAction.value) {
        const deletedCount = todoStore.emptyTrash()
        toast.success(`Corbeille vidée: ${deletedCount} tâche(s) supprimée(s) définitivement`)
    } else if (todoToDelete.value) {
        const deletedTodo = todoStore.removeTodoForever(todoToDelete.value.id)
        if (deletedTodo) {
            toast.error(`Tâche "${deletedTodo.title}" supprimée définitivement`)
        }
        todoToDelete.value = null
    }
    showModal.value = false
    isEmptyTrashAction.value = false
}
</script>


<template>
    <div class="trash-page">
        <div class="trash-header">
            <h1>Corbeille</h1>
            <button v-if="deletedTodos.length > 0" @click="confirmEmptyTrash" class="empty-btn">Vider la corbeille</button>
        </div>

        <div class="filters" v-if="deletedTodos.length > 0">
            <input v-model="filterText" placeholder="🔍 Chercher dans la corbeille..." class="filter-input" />
        </div>

        <div v-if="deletedTodos.length === 0">La corbeille est vide.</div>
        
        <ul class="todo-list">
            <li v-for="todo in filteredDeletedTodos" :key="todo.id">
                <span>{{ todo.title }}</span>
                <div class="actions">
                    <button @click="restoreTodo(todo.id)" class="restore-btn">Restaurer</button>
                    <button @click="confirmDelete(todo)" class="delete-forever-btn">Supprimer définitivement</button>
                </div>
            </li>
        </ul>

        <div class="links">
            <router-link to="/">Retour à la liste</router-link>
        </div>
        <ConfirmModal 
            :isOpen="showModal"
            :title="modalTitle"
            :message="modalMessage"
            @confirm="executeDelete"
            @cancel="showModal = false"
        />
    </div>
</template>



<style scoped>
.trash-page {
    padding: 32px 24px;
    max-width: 760px;
    margin: 0 auto;
    background: var(--bg-color);
    color: var(--text-color);
}

/* HEADER */
.trash-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.trash-header h1 {
    font-size: 1.6rem;
    font-weight: 600;
}

/* FILTRE */
.filter-input {
    width: 100%;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    color: var(--text-color);
    margin-bottom: 20px;
    transition: border 0.2s ease, box-shadow 0.2s ease;
}

.filter-input:focus {
    outline: none;
    border-color: var(--text-color);
    box-shadow: 0 0 0 2px rgba(100, 100, 100, 0.1);
}

/* LISTE */
.todo-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.todo-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    margin-bottom: 10px;
    border-radius: 12px;
    background: var(--card-bg);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.todo-list li:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
}

.todo-list span {
    font-weight: 500;
}

/* ACTIONS */
.actions {
    display: flex;
    gap: 10px;
}

button {
    padding: 8px 14px;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    background: transparent;
    color: var(--text-color);
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 0.9rem;
}

/* RESTAURER */
.restore-btn {
    border-color: #42b983;
    color: #42b983;
}

.restore-btn:hover {
    background: #42b983;
    color: white;
}

/* SUPPRESSION */
.delete-forever-btn,
.empty-btn {
    border-color: #e74c3c;
    color: #e74c3c;
}

.delete-forever-btn:hover,
.empty-btn:hover {
    background: #e74c3c;
    color: white;
}

/* LIENS */
a {
    color: var(--text-color);
    text-decoration: none;
    opacity: 0.7;
    transition: opacity 0.2s ease;
}

a:hover {
    opacity: 1;
}

.links {
    margin-top: 32px;
    text-align: center;
}
</style>
