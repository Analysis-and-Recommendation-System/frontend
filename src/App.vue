<template>
  <Menu v-if="!['/login', '/register'].includes($route.path)" />
  <router-view />
</template>

<script setup>
import Menu from './components/Menu.vue'
</script>

<script setup>
</script>
