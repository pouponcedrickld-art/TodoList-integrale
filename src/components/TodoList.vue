
<script setup>
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import TodoItem from '@/components/TodoItem.vue'
import draggable from 'vuedraggable'

const store = useTodoStore()
const todos = ref(store.todos)

// After drag ends, reorder the todos in the store
const onDragEnd = (evt) => {
    store.reorderTodos(todos.value)
}
</script>
<template>
    <div class="todo-list">
        <draggable v-model="todos" @end="onDragEnd">
            <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
        </draggable>
    </div>
</template>