<template>
    <div v-if="isOpen" class="modal-backdrop">
        <div class="modal-content">
            <h3>{{ title }}</h3>
            <p>{{ message }}</p>
            <div class="modal-actions">
                <button @click="$emit('cancel')" class="btn-cancel">Annuler</button>
                <button @click="$emit('confirm')" class="btn-confirm">Confirmer</button>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    isOpen: Boolean,
    title: String,
    message: String
})
defineEmits(['confirm', 'cancel'])
</script>

<style scoped>
.modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.modal-content {
    background: var(--bg-color, white);
    color: var(--text-color, black);
    padding: 20px;
    border-radius: 8px;
    min-width: 300px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 20px;
}

button { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; }
.btn-cancel { background: #ccc; }
.btn-confirm { background: #dc3545; color: white; }
</style>