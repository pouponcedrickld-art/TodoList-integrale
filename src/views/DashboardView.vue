<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import AddTodo from '@/components/AddTodo.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import Sortable from 'sortablejs'

const todoStore = useTodoStore()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const router = useRouter()
const toast = useToast()

const activeTodos = computed(() => todoStore.todos.filter(t => !t.deleted))

const filterText = ref('')
const filteredTodos = computed(() => {
    return activeTodos.value.filter(t => t.title.toLowerCase().includes(filterText.value.toLowerCase()))
})

// Correction du Mode Sombre : Appliquer la classe au body quand le thème change
watch(() => themeStore.theme, (newTheme) => {
    document.body.setAttribute('data-theme', newTheme)
    if (newTheme === 'dark') document.body.classList.add('dark-theme')
    else document.body.classList.remove('dark-theme')
}, { immediate: true })

// Configuration du Drag and Drop
const todoList = ref(null)
let sortableInstance = null

onMounted(() => {
    if (todoList.value) {    
        sortableInstance = new Sortable(todoList.value, {
            animation: 150,
            ghostClass: 'sortable-ghost',
            onEnd: (evt) => {
                // Appeler la méthode du store pour sauvegarder le nouvel ordre
                todoStore.reorderTodos(evt.oldIndex, evt.newIndex)
            }
        })        
    }
})

// Désactiver le drag & drop si un filtre est actif pour éviter les erreurs d'index
watch(filterText, (newValue) => {
    if (sortableInstance) {
        sortableInstance.option('disabled', newValue.trim().length > 0)
    }
})

// Gestion de l'édition en ligne
const editingText = ref('')

const isEditing = (todo) => {
    return todoStore.editingTodo && todoStore.editingTodo.id === todo.id
}

const startEdit = (todo) => {
    todoStore.setEditingTodo(todo)
    editingText.value = todo.title
}

const saveEdit = () => {
    if (todoStore.editingTodo && editingText.value.trim()) {
        const result = todoStore.updateTodo(todoStore.editingTodo.id, editingText.value.trim())
        if (result) {
            toast.success(`Tâche modifiée: "${result.oldTitle}" → "${result.newTitle}"`)
        }
    }
    cancelEdit()
}

const cancelEdit = () => {
    todoStore.setEditingTodo(null)
}

// Gestion du changement de statut (checkbox) avec notification
const onToggleComplete = (todo) => {
    todoStore.toggleComplete(todo.id)
    if (todo.completed) {
        toast.success(`Tâche "${todo.title}" terminée ! 👏`)
    } else {
        toast.info(`Tâche "${todo.title}" relancée`)
    }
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
        const deletedTodo = todoStore.deleteTodo(todoToDelete.value.id)
        if (deletedTodo) {
            toast.warning(`Tâche "${deletedTodo.title}" déplacée vers la corbeille`)
        }
        showModal.value = false
        todoToDelete.value = null
    }
}

const logout = () => {
    authStore.logout()
    router.push('/login')
}
</script>

<template>
    <div class="dashboard-view">
        <div class="header">
            <h1>Mes Tâches</h1>
            <div class="header-actions">
                <button @click="themeStore.toggleTheme" class="theme-btn">
                    {{ themeStore.theme === 'dark' ? '☀️' : '🌙' }}
                </button>
                <router-link to="/board" class="nav-link">Voir le Tableau 📋</router-link>
                <button @click="logout" class="logout-btn">Déconnexion</button>
            </div>
        </div>
        
        <AddTodo />

        <div class="filters">
            <input v-model="filterText" placeholder="🔍 Filtrer les tâches..." class="filter-input" />
        </div>

        <ul class="todo-list" ref="todoList">
            <li v-for="todo in filteredTodos" :key="todo.id" :class="{ completed: todo.completed }">
                <input type="checkbox" :checked="todo.completed" @change="onToggleComplete(todo)" :disabled="isEditing(todo)" />

                <template v-if="isEditing(todo)">
                    <input v-model="editingText" @keyup.enter="saveEdit" @keyup.esc="cancelEdit" class="edit-input" />
                    <button @click="saveEdit" class="save-btn" title="Enregistrer">✔️</button>
                    <button @click="cancelEdit" class="cancel-btn" title="Annuler">❌</button>
                </template>
                <template v-else>
                    <span>{{ todo.title }}</span>
                    <button @click="startEdit(todo)" class="edit-btn" title="Modifier">✏️</button>
                    <button @click="confirmDelete(todo)" class="delete-btn">🗑️</button>
                </template>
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



<style scoped>
.dashboard-view {
    padding: 24px;
    max-width: 800px;
    margin: 0 auto;
    background: var(--bg-color);
    color: var(--text-color);
}

/* HEADER */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.header h1 {
    font-size: 1.5rem;
    font-weight: 600;
}

.header-actions {
    display: flex;
    gap: 10px;
    align-items: center;
}

/* TOUS LES LIENS */
a {
    color: var(--text-color);
    text-decoration: none;
    opacity: 0.75;
    transition: opacity 0.2s ease, color 0.2s ease;
}

a:hover {
    opacity: 1;
}

.nav-link {
    font-weight: 500;
}

/* BOUTONS */
.theme-btn {
    background: none;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
    color: var(--text-color);
    transition: background 0.2s ease;
}

.theme-btn:hover {
    background: var(--card-bg);
}

.logout-btn {
    background: none;
    border: 1px solid #e74c3c;
    color: #e74c3c;
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.logout-btn:hover {
    background: #e74c3c;
    color: white;
}

/* FILTRE */
.filter-input {
    width: 100%;
    padding: 10px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    margin-bottom: 20px;
    background: var(--card-bg);
    color: var(--text-color);
}

.filter-input:focus {
    outline: none;
    border-color: var(--text-color);
}

/* LISTE */
.todo-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.todo-list li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    margin-bottom: 8px;
    border-radius: 8px;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    transition: transform 0.1s ease, box-shadow 0.15s ease;
}

.todo-list li:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.todo-list span {
    flex-grow: 1;
}

.completed span {
    text-decoration: line-through;
    opacity: 0.5;
}

/* ICÔNES */
.delete-btn,
.edit-btn,
.save-btn,
.cancel-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    opacity: 0.6;
    color: var(--text-color);
    transition: opacity 0.2s ease, transform 0.1s ease;
}

.delete-btn:hover,
.edit-btn:hover,
.save-btn:hover,
.cancel-btn:hover {
    opacity: 1;
    transform: scale(1.05);
}

/* INPUT EDIT */
.edit-input {
    flex-grow: 1;
    padding: 8px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    background: var(--card-bg);
    color: var(--text-color);
}

/* FOOTER LINKS */
.links {
    margin-top: 24px;
    text-align: center;
    opacity: 0.8;
}

/* DRAG */
.sortable-ghost {
    opacity: 0.4;
}
</style>