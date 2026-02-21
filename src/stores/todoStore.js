import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
    state: () => ({
        todos: JSON.parse(localStorage.getItem('todos')) || [], // Récupérer depuis localStorage
    }),
    actions: {
        // Ajouter une tâche
        addTodo(title) {
            const newTodo = {
                id: Date.now(),
                title,
                completed: false,
                deleted: false,
                createdAt: new Date(),
            }
            this.todos.push(newTodo)
            localStorage.setItem('todos', JSON.stringify(this.todos)) // Sauvegarde dans localStorage
        },

        // Modifier une tâche
        updateTodo(id, newTitle) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.title = newTitle
                localStorage.setItem('todos', JSON.stringify(this.todos))
            }
        },

        // Marquer une tâche comme terminée
        toggleComplete(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.completed = !todo.completed
                localStorage.setItem('todos', JSON.stringify(this.todos))
            }
        },

        // Supprimer une tâche (soft delete)
        deleteTodo(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.deleted = true
                localStorage.setItem('todos', JSON.stringify(this.todos))
            }
        },

// Restaurer une tâche
restoreTodo(id) {
            const todo = this.todos.find(t => t.id === id)
            if (todo) {
                todo.deleted = false
                localStorage.setItem('todos', JSON.stringify(this.todos))
            }
        },

// Supprimer définitivement une tâche
removeTodoForever(id) {
            this.todos = this.todos.filter(t => t.id !== id)
            localStorage.setItem('todos', JSON.stringify(this.todos))
        },

        // Réorganiser les tâches (pour le drag & drop)
        reorderTodos(newOrder) {
            this.todos = newOrder
            localStorage.setItem('todos', JSON.stringify(this.todos))
        },
    }
})