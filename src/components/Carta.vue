<script setup>
import { productos } from '../data/data.js'
import Producto from './Producto.vue'
</script>

<template>
  <section id="carta" class="container py-5">

    <!-- Título de la sección -->
    <div class="text-center mb-5">
      <h2 class="display-5 fw-bold">Nuestra carta</h2>
      <p class="text-muted">
        Descubre nuestros productos y especialidades.
      </p>
    </div>

    <!-- Cuadrícula de productos -->
    <div class="row g-4">

      <div
        v-for="producto in productos"
        :key="producto.id"
        class="col-12 col-sm-6 col-lg-4"
      >
        <Producto :producto="producto" />
      </div>

    </div>
  </section>
</template>