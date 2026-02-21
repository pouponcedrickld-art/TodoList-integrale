<template>
    <div class="not-found">
        <h1>404</h1>
        <p>La page que vous recherchez est introuvable.</p>
        <router-link to="/" class="back-home">Retour à l'accueil</router-link>
    </div>
</template>

<script setup>
// Pas besoin de script ici pour cette page, sauf si tu veux ajouter des fonctionnalités
</script>

<style scoped>
.not-found {
    text-align: center;
    padding: 50px;
}

.not-found h1 {
    font-size: 6rem;
    color: #ff6347;
}

.not-found p {
    font-size: 1.5rem;
    margin-top: 20px;
}

.back-home {
    display: inline-block;
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #007bff;
    color: #fff;
    text-decoration: none;
    border-radius: 5px;
}

.back-home:hover {
    background-color: #0056b3;
}
</style>