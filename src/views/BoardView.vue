                <script setup>
                import { computed, watch } from 'vue'
                import { useTodoStore } from '@/stores/todoStore'
                import { useThemeStore } from '@/stores/themeStore'
                import { useToast } from 'vue-toastification'
                import draggable from 'vuedraggable'
                
                const store = useTodoStore()
                const themeStore = useThemeStore()
                const toast = useToast()
                
                // Correction du Mode Sombre
                watch(() => themeStore.theme, (newTheme) => {
                    document.body.setAttribute('data-theme', newTheme)
                    if (newTheme === 'dark') document.body.classList.add('dark-theme')
                    else document.body.classList.remove('dark-theme')
                }, { immediate: true })
                
                // Fonction utilitaire pour créer une propriété calculée (get/set) pour chaque colonne
                const createColumn = (status) => computed({
                    get: () => store.todos.filter(t => {
                        // Gestion de la compatibilité : si pas de status, on utilise completed
                        const currentStatus = t.status || (t.completed ? 'done' : 'todo')
                        return currentStatus === status && !t.deleted
                    }),
                    set: (newOrder) => {
                        // Quand les tâches sont réordonnées dans cette colonne, on met à jour l'ordre
                        store.reorderTodosFromArray(newOrder)
                        // Ensuite, on met à jour le statut pour les tâches qui ont changé de colonne
                        newOrder.forEach(item => {
                            const currentStatus = item.status || (item.completed ? 'done' : 'todo')
                            if (currentStatus !== status) {
                                const result = store.updateStatus(item.id, status)
                                if (result) {
                                    const statusNames = {
                                        'todo': 'À faire',
                                        'in-progress': 'En cours',
                                        'done': 'Terminé'
                                    }
                                    toast.info(`Tâche "${result.todo.title}" déplacée: ${statusNames[result.oldStatus]} → ${statusNames[result.newStatus]}`)
                                }
                            }
                        })
                    }
                })
                
                const todoList = createColumn('todo')
                const inProgressList = createColumn('in-progress')
                const doneList = createColumn('done')
                
                // Suppression avec notification
                const deleteTask = (id) => {
                    const deleted = store.deleteTodo(id)
                    if (deleted) {
                        toast.warning(`Tâche "${deleted.title}" supprimée du tableau`)
                    }
                }
                </script>

                
<template>
    <div class="board-view">
        <router-link to="/" class="nav-link-back">← Retour au Dashboard</router-link>
        <div class="board-header">
            <h1>Tableau de Bord</h1>
            <button @click="themeStore.toggleTheme" class="theme-toggle">
                {{ themeStore.theme === 'dark' ? '☀️ Mode Clair' : '🌙 Mode Sombre' }}
            </button>
        </div>

        <div class="kanban-board">
            <!-- Colonne en cour -->
            <div class="column todo-column">
                <h2 class="column-title">En cours</h2>
                <draggable v-model="todoList" 
                    group="tasks" 
                    item-key="id"
                    class="drag-area"
                    ghost-class="ghost-card"
                    :key="`todo-${store.todos.length}`">
                    <template #item="{element}">
                        <div class="task-card">
                            <div class="card-content">
                                <p>{{ element.title }}</p>
                                <button @click.stop="deleteTask(element.id)" class="icon-btn delete-btn" title="Supprimer">×</button>
                            </div>
                            <span class="date">{{ new Date(element.createdAt).toLocaleDateString() }}</span>
                        </div>
                    </template>
                </draggable>
            </div>


            <!-- Colonne Terminé -->
            <div class="column done-column">
                <h2 class="column-title">Terminé</h2>
                <draggable 
                    v-model="doneList" 
                    group="tasks"
                    item-key="id"
                    class="drag-area"
                    ghost-class="ghost-card"
                    :key="`done-${store.todos.length}`"
                >
                    <template #item="{element}">
                        <div class="task-card done">
                            <div class="card-content">
                                <p>{{ element.title }}</p>
                                <button @click.stop="deleteTask(element.id)" class="icon-btn delete-btn" title="Supprimer">×</button>
                            </div>
                            <span class="date">{{ new Date(element.createdAt).toLocaleDateString() }}</span>
                        </div>
                    </template>
                </draggable>
            </div>
        </div>
    </div>
</template>


<style scoped>
.board-view { padding: 20px; min-height: 100vh; position: relative; }
.nav-link-back { position: absolute; top: 28px; left: 20px; font-weight: bold; text-decoration: none; color: var(--text-color); }

.board-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
.theme-toggle { padding: 8px 16px; border-radius: 20px; border: 1px solid var(--text-color); background: transparent; color: var(--text-color); cursor: pointer; transition: all 0.3s; }
.theme-toggle:hover { background: var(--text-color); color: var(--bg-color); }

.kanban-board { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; align-items: start; }
.column { background: var(--column-bg); padding: 15px; border-radius: 8px; min-height: 200px; display: flex; flex-direction: column; transition: background-color 0.3s; }
.column-title { font-size: 1.2rem; margin-bottom: 15px; text-align: center; font-weight: 600; }

.drag-area { flex-grow: 1; min-height: 100px; }

.task-card { background: var(--card-bg); padding: 15px; margin-bottom: 10px; border-radius: 6px; box-shadow: var(--shadow); cursor: grab; transition: transform 0.2s, box-shadow 0.2s, background-color 0.3s; }
.task-card:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.15); }
.card-content { display: flex; justify-content: space-between; align-items: center; gap: 5px; }
.card-content p { flex-grow: 1; }
.icon-btn { background: none; border: none; font-size: 1.1rem; cursor: pointer; padding: 2px 5px; line-height: 1; opacity: 0.7; transition: opacity 0.2s; }
.icon-btn:hover { opacity: 1; }
.delete-btn { color: #ff6b6b; }
.delete-btn:hover { color: #dc3545; }
.task-card p { margin: 0 0 8px 0; font-weight: 500; }
.task-card .date { font-size: 0.8rem; color: #888; }
.task-card.done { opacity: 0.7; text-decoration: line-through; }

/* Classe ajoutée par vuedraggable lors du déplacement */
.ghost-card { opacity: 0.5; background: #c8ebfb; border: 2px dashed #007bff; }

/* Couleurs spécifiques aux colonnes */
.todo-column { border-top: 4px solid #ffc107; }
.progress-column { border-top: 4px solid #17a2b8; }
.done-column { border-top: 4px solid #28a745; }
</style>