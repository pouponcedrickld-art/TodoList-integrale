<script setup>
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'

const props = defineProps({
    todo: Object
})

const store = useTodoStore()

// Toggle completion
const toggleComplete = () => {
    store.toggleComplete(props.todo.id)
}

// Edit the todo (not implemented here)
const editTodo = () => {
    const newTitle = prompt("Entrez un nouveau titre", props.todo.title)
    if (newTitle) {
        store.updateTodo(props.todo.id, newTitle)
    }
}

// Delete todo (soft delete)
const deleteTodo = () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
        store.deleteTodo(props.todo.id)
    }
}
</script>

<template>
    <div class="todo-item" :class="{ completed: todo.completed, deleted: todo.deleted }">
        <input type="checkbox" v-model="todo.completed" @change="toggleComplete" />
        <span v-if="!todo.deleted">{{ todo.title }}</span>
        <span v-if="todo.deleted" class="deleted">{{ todo.title }} (Supprimée)</span>
        <button @click="editTodo">Edit</button>
        <button @click="deleteTodo">Supprimer</button>
    </div>
</template>



<style scoped>
.completed {
    text-decoration: line-through;
    color: grey;
}

.deleted {
    color: red;
}
</style>