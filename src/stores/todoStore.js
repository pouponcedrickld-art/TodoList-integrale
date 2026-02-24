import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
    state: () => ({
        todos: JSON.parse(localStorage.getItem('todos')) || [], // Récupérer depuis localStorage
        editingTodo: null, // La tâche en cours d'édition
    }),
    actions: {
        // Ajouter une tâche
        addTodo(title) {
            const newTodo = {
                id: Date.now(),
                title,
                completed: false,
                status: 'todo', // Pour le Kanban
                deleted: false,
                createdAt: new Date(),
            }
            this.todos.push(newTodo)
            localStorage.setItem('todos', JSON.stringify(this.todos)) // Sauvegarde dans localStorage
            return newTodo
        },

        // Définir la tâche à modifier
        setEditingTodo(todo) {
            this.editingTodo = todo;
        },

        // Annuler l'édition
        cancelEdit() {
            this.editingTodo = null;
        },

        // Modifier une tâche
        updateTodo(id, newTitle) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                const oldTitle = todo.title
                todo.title = newTitle
                localStorage.setItem('todos', JSON.stringify(this.todos))
                this.editingTodo = null; // Réinitialiser après la mise à jour
                return { oldTitle, newTitle }
            }
            return null
        },

        // Marquer une tâche comme terminée
        toggleComplete(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.completed = !todo.completed
                todo.status = todo.completed ? 'done' : 'todo' // Synchro avec le statut
                localStorage.setItem('todos', JSON.stringify(this.todos))
            }
        },

        // Mettre à jour le statut (pour le Kanban)
        updateStatus(id, newStatus) {
            const todo = this.todos.find(t => t.id === id)
            if (todo && todo.status !== newStatus) {
                const oldStatus = todo.status
                todo.status = newStatus
                todo.completed = newStatus === 'done' // Synchro avec completed
                localStorage.setItem('todos', JSON.stringify(this.todos))
                return { todo, oldStatus, newStatus }
            }
            return null
        },

        // Supprimer une tâche (soft delete)
        deleteTodo(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.deleted = true
                localStorage.setItem('todos', JSON.stringify(this.todos))
                return todo
            }
            return null
        },

        // Restaurer une tâche
        restoreTodo(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.deleted = false
                localStorage.setItem('todos', JSON.stringify(this.todos))
                return todo
            }
            return null
        },

        // Supprimer définitivement une tâche
        removeTodoForever(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                this.todos = this.todos.filter(t => t.id !== id)
                localStorage.setItem('todos', JSON.stringify(this.todos))
                return todo
            }
            return null
        },

        // Vider la corbeille
        emptyTrash() {
            const deletedCount = this.todos.filter(t => t.deleted).length
            this.todos = this.todos.filter(t => !t.deleted)
            localStorage.setItem('todos', JSON.stringify(this.todos))
            return deletedCount
        },

        // Réordonner les tâches (pour le drag and drop)
        reorderTodos(oldIndex, newIndex) {
            const activeTodos = this.todos.filter(t => !t.deleted)
            const [movedTodo] = activeTodos.splice(oldIndex, 1)
            activeTodos.splice(newIndex, 0, movedTodo)
            
            // Mettre à jour l'ordre dans le tableau original
            let activeIndex = 0
            this.todos = this.todos.map(todo => {
                if (!todo.deleted) {
                    return activeTodos[activeIndex++]
                }
                return todo
            })
            
            localStorage.setItem('todos', JSON.stringify(this.todos))
        },

        // Réordonner les tâches depuis un tableau (pour vuedraggable)
        reorderTodosFromArray(newOrder) {
            // Créer une map des ID vers les tâches complètes
            const todoMap = new Map(this.todos.map(todo => [todo.id, todo]))
            
            // Reconstruire le tableau en respectant les tâches supprimées
            const deletedTodos = this.todos.filter(t => t.deleted)
            const activeTodos = newOrder.map(todo => todoMap.get(todo.id))
            
            this.todos = [...activeTodos, ...deletedTodos]
            localStorage.setItem('todos', JSON.stringify(this.todos))
        }
    }
})