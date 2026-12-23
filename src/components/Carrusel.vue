
<script setup>
import { imagenesCarrusel } from '../data/data.js'
</script>

<template>
  <div
    id="carruselCafeteria"
    class="carousel slide"
    data-bs-ride="carousel"
  >
    <!-- Indicadores -->
    <div class="carousel-indicators">
      <button
        v-for="(imagen, index) in imagenesCarrusel"
        :key="imagen.id"
        type="button"
        data-bs-target="#carruselCafeteria"
        :data-bs-slide-to="index"
        :class="{ active: index === 0 }"
        :aria-current="index === 0 ? 'true' : null"
        :aria-label="`Imagen ${index + 1}`"
      ></button>
    </div>

    <!-- Imágenes del carrusel -->
    <div class="carousel-inner">
      <div
        v-for="(imagen, index) in imagenesCarrusel"
        :key="imagen.id"
        class="carousel-item"
        :class="{ active: index === 0 }"
      >
        <img
          :src="imagen.imagen"
          :alt="imagen.textoAlternativo"
          class="d-block w-100"
        />

        <!-- Texto sobre la imagen -->
        <div class="carousel-caption d-none d-md-block">
          <h5>{{ imagen.titulo }}</h5>
          <p>{{ imagen.descripcion }}</p>
        </div>
      </div>
    </div>

    <!-- Botón anterior -->
    <button
      class="carousel-control-prev"
      type="button"
      data-bs-target="#carruselCafeteria"
      data-bs-slide="prev"
    >
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Anterior</span>
    </button>

    <!-- Botón siguiente -->
    <button
      class="carousel-control-next"
      type="button"
      data-bs-target="#carruselCafeteria"
      data-bs-slide="next"
    >
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Siguiente</span>
    </button>
  </div>
</template>
