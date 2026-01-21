<script setup></script>

<template>
  <header>
    <nav>
      <router-link to="/"> Home </router-link>
      <router-link to="/carrito"> Carrito </router-link>
    </nav>
  </header>
  <RouterView />
</template>

<style scoped lang="sass">
nav
  display: flex
  justify-content: center
  align-items: center
  gap: 20px
  a
    font-style: none
</style>
