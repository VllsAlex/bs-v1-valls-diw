<script setup>
import { cafeteria } from '../data/data.js'

const anioActual = new Date().getFullYear()
</script>

<template>
  <footer class="bg-dark text-white text-center py-3">

    <p class="mb-1 fw-semibold">
      {{ cafeteria.nombre }}
    </p>

    <p class="mb-0 small text-white-50">
      © {{ anioActual }} {{ cafeteria.nombre }}. Todos los derechos reservados.
    </p>

  </footer>
</template>
