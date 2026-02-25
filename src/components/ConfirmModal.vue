            
            <script setup>
            defineProps({
                isOpen: Boolean,
                title: String,
                message: String
            })
            defineEmits(['confirm', 'cancel'])
</script>

            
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

<style scoped>
.modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(3px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.modal-content {
    background: var(--card-bg);
    color: var(--text-color);
    padding: 24px;
    border-radius: 12px;
    min-width: 320px;
    max-width: 90%;
    border: 1px solid var(--border-color);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.15s ease-out;
}

.modal-content h3 {
    margin-top: 0;
    margin-bottom: 10px;
}

.modal-content p {
    margin: 0;
    opacity: 0.8;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 24px;
}

button {
    padding: 8px 14px;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    background: transparent;
    color: var(--text-color);
    cursor: pointer;
    transition: all 0.2s ease;
}

button:hover {
    opacity: 0.85;
}

.btn-cancel {
    background: transparent;
}

.btn-confirm {
    border-color: #e74c3c;
    color: #e74c3c;
}

.btn-confirm:hover {
    background: #e74c3c;
    color: white;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-4px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>