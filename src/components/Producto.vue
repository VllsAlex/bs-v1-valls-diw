<script setup>
defineProps({
  producto: Object
})
</script>

<template>
  <div class="card h-100 shadow-sm">
    <!-- Imagen del producto -->
    <img
      :src="producto.imagen"
      :alt="producto.nombre"
      class="card-img-top"
    />

    <div class="card-body d-flex flex-column">
      <!-- Nombre y etiquetas -->
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h5 class="card-title mb-0">{{ producto.nombre }}</h5>

        <div class="d-flex gap-1">
          <span v-if="producto.nuevo" class="badge text-bg-success">
            Nuevo
          </span>

          <span v-if="producto.vegano" class="badge text-bg-success">
            Vegano
          </span>
        </div>
      </div>

      <!-- Descripción -->
      <p class="card-text">
        {{ producto.descripcion }}
      </p>

      <!-- Precio -->
      <p class="fw-bold fs-5 mt-auto mb-0">
        {{ producto.precio.toFixed(2) }} €
      </p>
    </div>
  </div>
</template>